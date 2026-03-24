"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { getBookingDetails, cancelBooking } from "@/features/booking/services/bookingdetail.service";
import { BookingDetailData } from "@/features/booking/types/bookingdetail.types";
import {
    MapPin, Star, ChevronLeft, AlertCircle, RefreshCw,
    Calendar, Users, Clock, Phone, Mail, Globe, Hash,
    FileText, BedDouble, ShieldAlert, Info, X, Wifi,
    Coffee, Tv, Wind, Car, ShowerHead, Sparkles,
} from "lucide-react";
import Link from "next/link";

// ─── Helpers ──────────────────────────────────────────────────────────────────

const fmtDate = (d: string) => {
    // Handle both ISO strings "2026-03-19T..." and "DD/MM/YYYY HH:mm:ss"
    let date: Date;
    if (d.includes("/")) {
        const [datePart] = d.split(" ");
        const [day, month, year] = datePart.split("/");
        date = new Date(`${year}-${month}-${day}`);
    } else {
        date = new Date(d);
    }
    return date.toLocaleDateString("en-IN", { year: "numeric", month: "short", day: "numeric" });
};

const fmtCurrency = (amount: number, currency = "INR") =>
    new Intl.NumberFormat("en-IN", { style: "currency", currency, maximumFractionDigits: 0 }).format(amount);

const statusStyle = (s: string) => {
    switch (s.toLowerCase()) {
        case "confirmed": return { dot: "bg-emerald-400", badge: "bg-emerald-50 text-emerald-700 border-emerald-200" };
        case "pending": return { dot: "bg-amber-400", badge: "bg-amber-50 text-amber-700 border-amber-200" };
        case "cancelled": return { dot: "bg-red-400", badge: "bg-red-50 text-red-600 border-red-200" };
        default: return { dot: "bg-gray-400", badge: "bg-gray-50 text-gray-600 border-gray-200" };
    }
};

// Parse check-in/out times + min age from RateConditions array
const extractTimes = (conditions: string[]) => {
    let checkIn = "3:00 PM";
    let checkOut = "12:00 PM";
    let minAge = "18";
    for (const c of conditions) {
        const ci = c.match(/CheckIn Time-Begin:\s*([^\s,<]+\s*[AP]M)/i);
        if (ci) checkIn = ci[1].trim();
        const co = c.match(/CheckOut Time:\s*([^\s,<]+\s*[AP]M)/i);
        if (co) checkOut = co[1].trim();
        const age = c.match(/Minimum CheckIn Age\s*:\s*(\d+)/i);
        if (age) minAge = age[1];
    }
    return { checkIn, checkOut, minAge };
};

// Map amenity name to an icon
const amenityIcon = (name: string) => {
    const n = name.toLowerCase();
    if (n.includes("wifi") || n.includes("internet")) return Wifi;
    if (n.includes("coffee") || n.includes("tea")) return Coffee;
    if (n.includes("tv") || n.includes("television")) return Tv;
    if (n.includes("air condition") || n.includes("climate")) return Wind;
    if (n.includes("parking") || n.includes("valet")) return Car;
    if (n.includes("shower") || n.includes("bathroom")) return ShowerHead;
    return Sparkles;
};

// Subset of amenities to show by default
const FEATURED = new Set([
    "Free WiFi", "Free wired internet", "Coffee/tea maker", "Minibar",
    "In-room climate control (air conditioning)", "Room service (24 hours)",
    "Private bathroom", "In-room safe (laptop compatible)", "Free bottled water",
    "Rainfall showerhead", "Bathrobes", "Slippers",
]);

// ─── Primitives ───────────────────────────────────────────────────────────────

const Skeleton = ({ className = "" }: { className?: string }) => (
    <div className={`animate-pulse bg-gray-100 rounded-lg ${className}`} />
);

const BookingDetailSkeleton = () => (
    <div className="min-h-screen bg-gray-50">
        <div className="h-1 bg-gray-200 w-full" />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-8">
            <div className="space-y-3"><Skeleton className="h-8 w-64" /><Skeleton className="h-4 w-48" /></div>
            <Skeleton className="h-24 w-full" />
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_308px] gap-6">
                <div className="space-y-5">
                    <Skeleton className="h-48 w-full" />
                    <Skeleton className="h-72 w-full" />
                    <Skeleton className="h-32 w-full" />
                </div>
                <div className="space-y-5">
                    <Skeleton className="h-52 w-full" />
                    <Skeleton className="h-40 w-full" />
                    <Skeleton className="h-36 w-full" />
                </div>
            </div>
        </div>
    </div>
);

const Card = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
    <div className={`bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden ${className}`}>
        {children}
    </div>
);

const CardHeader = ({ icon: Icon, title }: { icon: React.ElementType; title: string }) => (
    <div className="flex items-center gap-2.5 px-6 py-4 border-b border-gray-50">
        <div className="w-7 h-7 rounded-lg bg-gray-50 flex items-center justify-center shrink-0">
            <Icon className="w-3.5 h-3.5 text-gray-500" />
        </div>
        <h3 className="text-[11px] font-semibold text-gray-500 tracking-widest uppercase">{title}</h3>
    </div>
);

const Row = ({ label, value }: { label: string; value: React.ReactNode }) => (
    <div className="flex items-start justify-between py-2.5 border-b border-gray-50 last:border-0">
        <span className="text-sm text-gray-400 shrink-0 mr-4">{label}</span>
        <span className="text-sm text-gray-800 font-medium text-right break-all">{value}</span>
    </div>
);

// ─── Cancel Dialog ────────────────────────────────────────────────────────────

const CancelDialog = ({
    booking, isCancelling, onClose, onConfirm,
}: {
    booking: BookingDetailData;
    isCancelling: boolean;
    onClose: () => void;
    onConfirm: () => void;
}) => {
    const charge = booking.Rooms[0]?.CancelPolicies?.[0]?.CancellationCharge ?? 0;
    return (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={!isCancelling ? onClose : undefined} />
            <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden">
                <div className="h-1 bg-gradient-to-r from-red-400 to-rose-500" />
                <div className="p-6">
                    <div className="flex items-start justify-between mb-5">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center shrink-0">
                                <ShieldAlert className="w-5 h-5 text-red-500" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-900">Cancel booking?</h3>
                                <p className="text-xs text-gray-400 mt-0.5">This cannot be undone</p>
                            </div>
                        </div>
                        {!isCancelling && (
                            <button onClick={onClose} className="text-gray-300 hover:text-gray-500 transition-colors ml-2">
                                <X className="w-5 h-5" />
                            </button>
                        )}
                    </div>

                    <div className="bg-gray-50 rounded-xl p-4 mb-5 space-y-1.5">
                        <p className="text-sm font-semibold text-gray-800">{booking.HotelName}</p>
                        <p className="text-xs text-gray-500">Booking #{booking.BookingId}</p>
                        <p className="text-xs text-gray-500">
                            {fmtDate(booking.CheckInDate)} – {fmtDate(booking.CheckOutDate)}
                        </p>
                        {charge > 0 && (
                            <p className="text-xs text-red-500 font-semibold pt-1">
                                ⚠ {charge}% cancellation charge applies
                            </p>
                        )}
                    </div>

                    <div className="flex gap-3">
                        <button
                            onClick={onClose}
                            disabled={isCancelling}
                            className="flex-1 py-2.5 text-sm font-medium text-gray-600 bg-gray-100 rounded-xl hover:bg-gray-200 disabled:opacity-40 transition-colors"
                        >
                            Keep booking
                        </button>
                        <button
                            onClick={onConfirm}
                            disabled={isCancelling}
                            className="flex-1 py-2.5 text-sm font-medium text-white bg-red-500 rounded-xl hover:bg-red-600 disabled:opacity-40 transition-colors flex items-center justify-center gap-2"
                        >
                            {isCancelling
                                ? <><RefreshCw className="w-3.5 h-3.5 animate-spin" /> Cancelling…</>
                                : "Yes, cancel"}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

// ─── Page ─────────────────────────────────────────────────────────────────────

const BookingDetailPage = () => {
    const params = useParams();
    const bookingId = params.id as string;

    const [booking, setBooking] = useState<BookingDetailData | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [isCancelling, setIsCancelling] = useState(false);
    const [showCancelDialog, setShowCancelDialog] = useState(false);
    const [showAllAmenities, setShowAllAmenities] = useState(false);

    const loadBooking = async () => {
        setIsLoading(true);
        setError(null);
        try {
            const res = await getBookingDetails(bookingId);
            if (res?.success && res?.data) setBooking(res.data);
            else setError("Booking not found.");
        } catch (err: any) {
            setError(err?.message || "Failed to load booking details.");
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => { if (bookingId) loadBooking(); }, [bookingId]);

    const confirmCancel = async () => {
        if (!bookingId) return;
        setIsCancelling(true);
        try {
            const res = await cancelBooking(bookingId);
            if (res.success) { await loadBooking(); setShowCancelDialog(false); }
        } catch (err) { console.error(err); }
        finally { setIsCancelling(false); }
    };

    const canCancel = () => {
        if (!booking) return false;
        if (booking.HotelBookingStatus.toLowerCase() === "cancelled") return false;
        return new Date() <= new Date(booking.LastCancellationDate);
    };

    if (isLoading) return <BookingDetailSkeleton />;

    if (error || !booking) return (
        <main className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
            <div className="text-center max-w-sm">
                <div className="w-12 h-12 rounded-2xl bg-red-50 flex items-center justify-center mx-auto mb-4">
                    <AlertCircle className="w-6 h-6 text-red-400" />
                </div>
                <p className="font-semibold text-gray-800 mb-1">Could not load booking</p>
                <p className="text-sm text-gray-400 mb-6">{error ?? "Booking not found"}</p>
                <div className="flex gap-3 justify-center">
                    <Link href="/bookings" className="flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-gray-600 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
                        <ChevronLeft className="w-4 h-4" /> Bookings
                    </Link>
                    <button onClick={loadBooking} className="flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-white bg-gray-900 rounded-xl hover:bg-gray-800 transition-colors">
                        <RefreshCw className="w-4 h-4" /> Retry
                    </button>
                </div>
            </div>
        </main>
    );

    const st = statusStyle(booking.HotelBookingStatus);
    const room = booking.Rooms[0];
    const times = extractTimes(booking.RateConditions ?? []);
    const allAmenities: string[] = room?.Amenities ?? [];
    const featuredAmenities = allAmenities.filter(a => FEATURED.has(a));
    const displayAmenities = showAllAmenities
        ? allAmenities
        : (featuredAmenities.length ? featuredAmenities : allAmenities.slice(0, 12));
    const nights = Math.max(1, Math.round(
        (new Date(booking.CheckOutDate).getTime() - new Date(booking.CheckInDate).getTime()) / 86400000
    ));

    return (
        <>
            <div className="min-h-screen">
                {/* <div className="h-1 bg-gradient-to-r from-slate-800 via-slate-600 to-slate-400" /> */}

                <div className="container">

                    {/* Breadcrumb + status */}
                    {/* <div className="flex items-center justify-between">
                        <Link href="/bookings" className="flex items-center gap-1 text-sm text-gray-400 hover:text-gray-700 transition-colors">
                            <ChevronLeft className="w-4 h-4" /> All bookings
                        </Link>
                        <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full border ${st.badge}`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${st.dot}`} />
                            {booking.HotelBookingStatus}
                        </span>
                    </div> */}

                    {/* Hotel heading */}
                    <div>
                        <div className="flex items-start gap-3 flex-wrap mt-5">
                            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 leading-tight">
                                {booking.HotelName}
                            </h1>
                            {booking.StarRating && (
                                <span className="mt-1 inline-flex items-center gap-1 bg-amber-50 border border-amber-100 text-amber-700 text-xs font-bold px-2.5 py-1 rounded-full shrink-0">
                                    <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                                    {booking.StarRating}-star
                                </span>
                            )}
                        </div>
                        <p className="flex items-center gap-1.5 text-sm text-gray-400 mt-1.5">
                            <MapPin className="w-3.5 h-3.5 shrink-0" />
                            {booking.AddressLine1} {booking.City}
                        </p>
                    </div>

                    {/* Stay strip */}
                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm mt-4">
                        <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-y sm:divide-y-0 divide-gray-100">
                            {[
                                { label: "Check-in", value: fmtDate(booking.CheckInDate), sub: `From ${times.checkIn}`, icon: Calendar },
                                { label: "Check-out", value: fmtDate(booking.CheckOutDate), sub: `By ${times.checkOut}`, icon: Calendar },
                                { label: "Duration", value: `${nights} night${nights !== 1 ? "s" : ""}`, sub: `${booking.NoOfRooms} room${booking.NoOfRooms > 1 ? "s" : ""}`, icon: Clock },
                                { label: "Guests", value: `${booking.GuestInfo.adults} adult${booking.GuestInfo.adults > 1 ? "s" : ""}`, sub: booking.GuestInfo.children > 0 ? `${booking.GuestInfo.children} children` : "No children", icon: Users },
                            ].map(({ label, value, sub, icon: Icon }) => (
                                <div key={label} className="flex flex-col px-5 py-4">
                                    <span className="flex items-center gap-1.5 text-[11px] text-gray-400 mb-1 font-medium uppercase tracking-wide">
                                        <Icon className="w-3 h-3" />{label}
                                    </span>
                                    <span className="text-sm font-bold text-gray-900">{value}</span>
                                    <span className="text-xs text-gray-400 mt-0.5">{sub}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Two-column layout */}
                    <div className="grid grid-cols-1 lg:grid-cols-[1fr_308px] gap-6 items-start">

                        {/* ─ Left ─ */}
                        <div className="space-y-5 mt-5">

                            {/* Booking details */}
                            <Card>
                                <CardHeader icon={Hash} title="Booking Details" />
                                <div className="px-6 py-4">
                                    <Row label="Booking ID" value={`#${booking.BookingId}`} />
                                    <Row label="Confirmation" value={booking.ConfirmationNo} />
                                    <Row label="TBO Reference" value={booking.TBOReferenceNo} />
                                    <Row label="Booking Ref" value={booking.BookingRefNo} />
                                    <Row label="Invoice No." value={booking.InvoiceNo} />
                                    <Row label="Booked on" value={fmtDate(booking.BookingDate)} />
                                    <Row label="Source" value={booking.BookingSource} />
                                </div>
                            </Card>

                            {/* Room(s) */}
                            {booking.Rooms.map((r) => (
                                <Card key={r.RoomId}>
                                    <CardHeader icon={BedDouble} title="Room Details" />
                                    <div className="px-6 py-5">
                                        {/* Name + price */}
                                        <div className="flex items-start justify-between gap-4 mb-4">
                                            <div>
                                                <p className="font-semibold text-gray-900">{r.RoomTypeName}</p>
                                                <p className="text-xs text-gray-400 mt-0.5">Room {r.RoomIndex} · {r.AdultCount} adult{r.AdultCount > 1 ? "s" : ""}{r.ChildCount > 0 ? `, ${r.ChildCount} child` : ""}</p>
                                                {r.Inclusion && (
                                                    <span className="inline-flex mt-2 text-xs bg-emerald-50 text-emerald-700 border border-emerald-100 px-2.5 py-1 rounded-lg font-medium">
                                                        {r.Inclusion}
                                                    </span>
                                                )}
                                            </div>
                                            <div className="text-right shrink-0">
                                                <p className="text-lg font-bold text-gray-900">
                                                    {fmtCurrency(r.PriceBreakUp.RoomRate + r.PriceBreakUp.RoomTax)}
                                                </p>
                                                <p className="text-xs text-gray-400">incl. taxes</p>
                                            </div>
                                        </div>

                                        {/* Price breakdown */}
                                        <div className="bg-gray-50 rounded-xl p-3 mb-4 space-y-1.5 text-xs">
                                            <div className="flex justify-between text-gray-600">
                                                <span>Room rate</span>
                                                <span className="font-medium">{fmtCurrency(r.PriceBreakUp.RoomRate)}</span>
                                            </div>
                                            <div className="flex justify-between text-gray-600">
                                                <span>Tax</span>
                                                <span className="font-medium">{fmtCurrency(r.PriceBreakUp.RoomTax)}</span>
                                            </div>
                                            {r.PriceBreakUp.AgentCommission > 0 && (
                                                <div className="flex justify-between text-emerald-600">
                                                    <span>Agent commission</span>
                                                    <span className="font-medium">−{fmtCurrency(r.PriceBreakUp.AgentCommission)}</span>
                                                </div>
                                            )}
                                        </div>

                                        {/* Room description HTML */}
                                        <div
                                            className="text-sm text-gray-600 leading-relaxed
                                                [&_p]:my-1 [&_b]:font-semibold [&_b]:text-gray-700"
                                            dangerouslySetInnerHTML={{ __html: r.RoomDescription }}
                                        />
                                    </div>

                                    {/* Amenities */}
                                    {allAmenities.length > 0 && (
                                        <div className="border-t border-gray-50 px-6 py-5">
                                            <p className="text-[11px] font-semibold text-gray-500 uppercase tracking-widest mb-3">
                                                Amenities
                                            </p>
                                            <div className="flex flex-wrap gap-2">
                                                {displayAmenities.map((a) => {
                                                    const Icon = amenityIcon(a);
                                                    return (
                                                        <span key={a} className="inline-flex items-center gap-1.5 text-xs bg-gray-50 text-gray-600 border border-gray-100 px-2.5 py-1.5 rounded-lg">
                                                            <Icon className="w-3 h-3 text-gray-400 shrink-0" />
                                                            {a}
                                                        </span>
                                                    );
                                                })}
                                            </div>
                                            {(allAmenities.length > displayAmenities.length || showAllAmenities) && (
                                                <button
                                                    onClick={() => setShowAllAmenities(v => !v)}
                                                    className="mt-3 text-xs text-blue-600 hover:underline"
                                                >
                                                    {showAllAmenities
                                                        ? "Show fewer amenities"
                                                        : `+${allAmenities.length - displayAmenities.length} more amenities`}
                                                </button>
                                            )}
                                        </div>
                                    )}
                                </Card>
                            ))}

                            {/* Guests */}
                            <Card>
                                <CardHeader icon={Users} title="Guest Information" />
                                <div className="divide-y divide-gray-50">
                                    {booking.GuestInfo.guestList.map((guest, i) => (
                                        <div key={i} className="flex items-center justify-between px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-500 shrink-0">
                                                    {guest.firstName?.[0]}{guest.lastName?.[0]}
                                                </div>
                                                <div>
                                                    <p className="text-sm font-medium text-gray-800">
                                                        {guest.title} {guest.firstName} {guest.lastName}
                                                        {guest.isLeadGuest && (
                                                            <span className="ml-2 text-[10px] bg-blue-50 text-blue-600 border border-blue-100 px-1.5 py-0.5 rounded-md font-semibold">
                                                                Lead
                                                            </span>
                                                        )}
                                                    </p>
                                                    <div className="flex flex-wrap items-center gap-2 mt-0.5">
                                                        <span className="text-xs text-gray-400">{guest.email}</span>
                                                        <span className="text-gray-200 text-xs">·</span>
                                                        <span className="text-xs text-gray-400">{guest.phone}</span>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="text-right shrink-0 ml-4">
                                                <p className="text-xs font-medium text-gray-600">Room {guest.roomIndex}</p>
                                                <p className="text-xs text-gray-400">Age {guest.age}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </Card>

                            {/* Cancellation policy */}
                            {room?.CancelPolicies?.length > 0 && (
                                <Card className="mb-4" >
                                    <CardHeader icon={ShieldAlert} title="Cancellation Policy" />
                                    <div className="divide-y divide-gray-50">
                                        {room.CancelPolicies.map((p, i) => (
                                            <div key={i} className="flex items-center justify-between px-6 py-4">
                                                <div>
                                                    <p className="text-sm text-gray-700">
                                                        {fmtDate(p.FromDate)} – {fmtDate(p.ToDate)}
                                                    </p>
                                                    <p className="text-xs text-gray-400 mt-0.5">
                                                        {p.ChargeType === 2 ? "Percentage of total amount" : "Fixed charge"}
                                                    </p>
                                                </div>
                                                <span className={`text-sm font-bold px-3 py-1 rounded-lg ${p.CancellationCharge === 0
                                                        ? "text-emerald-700 bg-emerald-50"
                                                        : "text-red-600 bg-red-50"
                                                    }`}>
                                                    {p.CancellationCharge}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="px-6 py-3.5 bg-amber-50 border-t border-amber-100 flex items-start gap-2">
                                        <Clock className="w-3.5 h-3.5 text-amber-600 mt-0.5 shrink-0" />
                                        <p className="text-xs text-amber-700">
                                            <span className="font-semibold">Deadline: </span>
                                            {new Date(booking.LastCancellationDate).toLocaleString("en-IN", {
                                                dateStyle: "medium", timeStyle: "short",
                                            })}
                                        </p>
                                    </div>
                                </Card>
                            )}
                        </div>

                        {/* ─ Right ─ */}
                        <div className="space-y-5">

                            {/* Price summary */}
                            <Card className="mt-5">
                                <CardHeader icon={FileText} title="Price Summary" />
                                <div className="px-6 py-4 space-y-3">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-500">Room charges</span>
                                        <span className="text-gray-800">
                                            {fmtCurrency(booking.Rooms.reduce((s, r) => s + r.PriceBreakUp.RoomRate, 0))}
                                        </span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-500">Taxes & fees</span>
                                        <span className="text-gray-800">{fmtCurrency(booking.NetTax)}</span>
                                    </div>
                                    <div className="border-t border-dashed border-gray-200 pt-3">
                                        <div className="flex justify-between">
                                            <span className="text-sm font-semibold text-gray-900">Total</span>
                                            <span className="text-lg font-bold text-gray-900">{fmtCurrency(booking.NetAmount)}</span>
                                        </div>
                                        <p className="text-xs text-gray-400 text-right mt-0.5">Invoice {booking.InvoiceNo}</p>
                                    </div>
                                </div>
                                <div className="px-6 pb-5">
                                    {canCancel() ? (
                                        <button
                                            onClick={() => setShowCancelDialog(true)}
                                            className="w-full py-2.5 rounded-xl text-sm font-medium text-red-600 bg-red-50 border border-red-100 hover:bg-red-100 transition-colors"
                                        >
                                            Cancel booking
                                        </button>
                                    ) : booking.HotelBookingStatus.toLowerCase() === "cancelled" ? (
                                        <div className="w-full py-2.5 rounded-xl text-sm text-center text-red-400 bg-red-50 border border-red-100">
                                            Booking cancelled
                                        </div>
                                    ) : (
                                        <div className="w-full py-2.5 rounded-xl text-sm text-center text-gray-400 bg-gray-50 border border-gray-100">
                                            Cancellation period ended
                                        </div>
                                    )}
                                </div>
                            </Card>

                            {/* Hotel contact */}
                            <Card>
                                <CardHeader icon={Phone} title="Hotel Contact" />
                                <div className="px-6 py-4 space-y-3">
                                    {booking.HotelInfo.PhoneNumber && (
                                        <a href={`tel:${booking.HotelInfo.PhoneNumber}`}
                                            className="flex items-center gap-2.5 text-sm text-gray-700 hover:text-blue-600 transition-colors group">
                                            <span className="w-7 h-7 rounded-lg bg-gray-50 flex items-center justify-center shrink-0 group-hover:bg-blue-50 transition-colors">
                                                <Phone className="w-3.5 h-3.5 text-gray-400 group-hover:text-blue-500" />
                                            </span>
                                            {booking.HotelInfo.PhoneNumber}
                                        </a>
                                    )}
                                    {booking.HotelInfo.Email && (
                                        <a href={`mailto:${booking.HotelInfo.Email}`}
                                            className="flex items-center gap-2.5 text-sm text-gray-700 hover:text-blue-600 transition-colors group">
                                            <span className="w-7 h-7 rounded-lg bg-gray-50 flex items-center justify-center shrink-0 group-hover:bg-blue-50 transition-colors">
                                                <Mail className="w-3.5 h-3.5 text-gray-400 group-hover:text-blue-500" />
                                            </span>
                                            <span className="truncate">{booking.HotelInfo.Email}</span>
                                        </a>
                                    )}
                                    {booking.HotelInfo.Website && (
                                        <a href={booking.HotelInfo.Website} target="_blank" rel="noopener noreferrer"
                                            className="flex items-center gap-2.5 text-sm text-gray-700 hover:text-blue-600 transition-colors group">
                                            <span className="w-7 h-7 rounded-lg bg-gray-50 flex items-center justify-center shrink-0 group-hover:bg-blue-50 transition-colors">
                                                <Globe className="w-3.5 h-3.5 text-gray-400 group-hover:text-blue-500" />
                                            </span>
                                            Visit website
                                        </a>
                                    )}
                                    <div className="pt-2 border-t border-gray-50 text-xs text-gray-400 leading-relaxed">
                                        {booking.HotelInfo.Address}
                                    </div>
                                </div>
                            </Card>

                            {/* Before you arrive — real data from RateConditions */}
                            <div className="rounded-2xl bg-slate-800 p-5">
                                <div className="flex items-center gap-2 mb-4">
                                    <Info className="w-4 h-4 text-slate-300 shrink-0" />
                                    <h3 className="text-sm font-semibold text-slate-100">Before you arrive</h3>
                                </div>
                                <ul className="space-y-2.5 text-xs text-slate-400 leading-relaxed">
                                    <li className="flex gap-2">
                                        <span className="text-slate-600 shrink-0">—</span>
                                        Check-in from <span className="text-slate-200 font-semibold">{times.checkIn}</span>,
                                        check-out by <span className="text-slate-200 font-semibold">{times.checkOut}</span>
                                    </li>
                                    <li className="flex gap-2">
                                        <span className="text-slate-600 shrink-0">—</span>
                                        Minimum check-in age: <span className="text-slate-200 font-semibold">{times.minAge} years</span>
                                    </li>
                                    <li className="flex gap-2">
                                        <span className="text-slate-600 shrink-0">—</span>
                                        Valid government-issued photo ID required at check-in
                                    </li>
                                    <li className="flex gap-2">
                                        <span className="text-slate-600 shrink-0">—</span>
                                        Credit/debit card or cash deposit required for incidentals
                                    </li>
                                    <li className="flex gap-2">
                                        <span className="text-slate-600 shrink-0">—</span>
                                        Show this booking confirmation at the front desk
                                    </li>
                                    {booking.GuestNationality === "IN" && (
                                        <li className="flex gap-2">
                                            <span className="text-slate-600 shrink-0">—</span>
                                            Indian citizens must present a valid Indian government ID
                                        </li>
                                    )}
                                    {booking.RateConditions?.some(c => c.toLowerCase().includes("early check out")) && (
                                        <li className="flex gap-2">
                                            <span className="text-slate-600 shrink-0">—</span>
                                            Early check-out may attract full cancellation charge
                                        </li>
                                    )}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {showCancelDialog && (
                <CancelDialog
                    booking={booking}
                    isCancelling={isCancelling}
                    onClose={() => setShowCancelDialog(false)}
                    onConfirm={confirmCancel}
                />
            )}
        </>
    );
};

export default BookingDetailPage;