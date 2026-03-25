"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { getBookingDetails, cancelBooking } from "@/features/booking/services/bookingdetail.service";
import { BookingDetailResponse } from "@/features/booking/types/bookingdetail.types";
import {
    Star, MapPin, Images, Wifi, UtensilsCrossed, Dumbbell,
    Waves, ParkingCircle, HeadphonesIcon, Coffee, Tv, Wind,
    Car, ShowerHead, Sparkles, Building2, ShieldAlert, Clock,
    CreditCard, CheckCircle2, XCircle, Info, X,
} from "lucide-react";
import Button from "@/components/ui/Button";

// ─── Helpers ──────────────────────────────────────────────────────────────────

const fmtDate = (d: string) => {
    if (!d) return "—";
    let date: Date;
    if (d.includes("/")) {
        const [dp] = d.split(" ");
        const [day, month, year] = dp.split("/");
        date = new Date(`${year}-${month}-${day}`);
    } else {
        date = new Date(d);
    }
    return date.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
};

const fmtDateShort = (d: string) => {
    if (!d) return "—";
    let date: Date;
    if (d.includes("/")) {
        const [dp] = d.split(" ");
        const [day, month, year] = dp.split("/");
        date = new Date(`${year}-${month}-${day}`);
    } else {
        date = new Date(d);
    }
    return date.toLocaleDateString("en-IN", { day: "2-digit", month: "2-digit", year: "numeric" });
};

const fmtCurrency = (amount: number, currency = "INR") =>
    new Intl.NumberFormat("en-IN", { style: "currency", currency, maximumFractionDigits: 2 }).format(amount);

const extractTimes = (conditions: string[] = []) => {
    let checkIn = "3:00 PM";
    let checkOut = "11:00 AM";
    let minAge = "21";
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

const parseDate = (dateStr: string) => {
    if (!dateStr) return null;

    if (dateStr.includes("/")) {
        const [datePart] = dateStr.split(" ");
        const [day, month, year] = datePart.split("/");
        return new Date(`${year}-${month}-${day}`);
    }

    return new Date(dateStr);
};

const getActiveCancelPolicy = (policies: any[] = []) => {
    const now = new Date();

    return policies.find((p) => {
        const from = parseDate(p.FromDate);
        const to = parseDate(p.ToDate);

        if (!from || !to) return false;

        return now >= from && now <= to;
    });
};

const amenityIcon = (name: string) => {
    const n = name.toLowerCase();
    if (n.includes("wifi") || n.includes("internet")) return Wifi;
    if (n.includes("restaurant") || n.includes("dining")) return UtensilsCrossed;
    if (n.includes("fitness") || n.includes("gym")) return Dumbbell;
    if (n.includes("pool") || n.includes("swim")) return Waves;
    if (n.includes("parking") || n.includes("valet")) return ParkingCircle;
    if (n.includes("concierge") || n.includes("service")) return HeadphonesIcon;
    if (n.includes("coffee") || n.includes("tea")) return Coffee;
    if (n.includes("tv") || n.includes("television")) return Tv;
    if (n.includes("air condition") || n.includes("climate")) return Wind;
    if (n.includes("car")) return Car;
    if (n.includes("shower") || n.includes("bathroom")) return ShowerHead;
    return Sparkles;
};

// ─── Sub-components ───────────────────────────────────────────────────────────

const DetailRow = ({ label, value }: { label: string; value: React.ReactNode }) => (
    <div className="flex items-start py-2 border-b border-gray-100 last:border-0">
        <span className="text-sm text-gray-500 w-52 shrink-0">{label}</span>
        <span className="text-sm text-gray-900">{value}</span>
    </div>
);

const BoolVal = ({ val }: { val: string }) => (
    <span className="text-gray-900">{val}</span>
);

const SectionLabel = ({ icon: Icon, title }: { icon: React.ElementType; title: string }) => (
    <div className="flex items-center gap-2 mb-3">
        <Icon className="w-4 h-4 text-gray-500" />
        <span className="text-xs font-semibold text-gray-500 uppercase tracking-widest">{title}</span>
    </div>
);

// ─── Cancel Booking Dialog ────────────────────────────────────────────────────

interface CancelBookingDialogProps {
    open: boolean;
    onClose: () => void;
    onConfirm: () => void;
    refundAmount: number;
    cancellationFee: number;
    currency?: string;
    isCancelling?: boolean;
}

const CancelBookingDialog = ({
    open,
    onClose,
    onConfirm,
    refundAmount,
    cancellationFee,
    currency = "INR",
    isCancelling = false,
}: CancelBookingDialogProps) => {
    const [agreed, setAgreed] = useState(false);
    const fmt = (n: number) => fmtCurrency(n, currency);

    // Reset checkbox when dialog opens/closes
    useEffect(() => {
        if (!open) setAgreed(false);
    }, [open]);

    if (!open) return null;

    return (
        /* Backdrop */
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4"
            onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
        >
            {/* Dialog */}
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-7 relative animate-in fade-in zoom-in-95 duration-200">

                {/* Close button */}
                <button
                    onClick={onClose}
                    className="absolute top-5 right-5 w-8 h-8 flex items-center justify-center rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
                >
                    <X className="w-4 h-4" />
                </button>

                {/* Title */}
                <h2 className="text-xl font-bold text-gray-900 text-center mb-1 pr-6">
                    Cancel Booking
                </h2>
                <p className="text-base font-semibold text-gray-800 text-center mb-6 leading-snug">
                    Are you sure you want to cancel<br />this booking?
                </p>

                {/* Refund / Fee row */}
                <div className="flex justify-center gap-10 mb-5">
                    <div className="flex items-center gap-2 text-sm text-gray-700">
                        <span className="w-1.5 h-1.5 rounded-full bg-gray-500 shrink-0" />
                        <span>Refund Amount:&nbsp;<span className="font-semibold text-gray-900">{fmt(refundAmount)}</span></span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-700">
                        <span className="w-1.5 h-1.5 rounded-full bg-gray-500 shrink-0" />
                        <span>Cancellation Fee:&nbsp;<span className="font-semibold text-gray-900">{fmt(cancellationFee)}</span></span>
                    </div>
                </div>

                {/* Info notice */}
                <div className="flex items-start gap-2.5 bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 mb-5">
                    <Info className="w-4 h-4 text-gray-400 mt-0.5 shrink-0" />
                    <p className="text-sm text-gray-600 leading-snug">
                        {fmt(refundAmount)} will be refunded after cancellation is processed.
                    </p>
                </div>

                {/* Agree checkbox */}
                <label className="flex items-center gap-3 cursor-pointer mb-7 select-none">
                    <input
                        type="checkbox"
                        checked={agreed}
                        onChange={(e) => setAgreed(e.target.checked)}
                        className="w-4 h-4 rounded border-gray-300 accent-gray-900 cursor-pointer"
                    />
                    <span className="text-sm text-gray-700">
                        I agree to the cancellation and refund terms.
                    </span>
                </label>

                {/* Action buttons */}
                <div className="flex gap-3">
                    <Button
                        onClick={onClose}
                        className="flex-1 py-3.5 rounded-full text-sm font-semibold text-gray-800 bg-gray-100 hover:bg-gray-200 transition-colors"
                    >
                        Go Back
                    </Button>
                    <Button
                        onClick={() => { if (agreed && !isCancelling) onConfirm(); }}
                        disabled={!agreed || isCancelling}
                        className="flex-1 py-3.5 rounded-full transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                        {isCancelling ? (
                            <div className="flex items-center justify-center gap-2">
                                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                Cancelling...
                            </div>
                        ) : (
                            "Confirm Cancellation"
                        )}
                    </Button>
                </div>
            </div>
        </div>
    );
};

// ─── Page ─────────────────────────────────────────────────────────────────────

const BookingDetailsPage = () => {
    const params = useParams();
    const bookingId = params.id;
    const [bookingDetails, setBookingDetails] = useState<BookingDetailResponse | null>(null);
    const [showCancelDialog, setShowCancelDialog] = useState(false);
    const [showAllAmenities, setShowAllAmenities] = useState(false);
    const [isCancelling, setIsCancelling] = useState(false);

    const fetchBookingDetails = async () => {
        if (!bookingId || typeof bookingId !== "string") return;
        const response = await getBookingDetails(bookingId);
        setBookingDetails(response);
    };

    useEffect(() => { fetchBookingDetails(); }, [bookingId]);

    const data = bookingDetails?.data;
    if (!data) return (
        <div className="min-h-screen bg-white flex items-center justify-center">
            <div className="w-8 h-8 border-2 border-gray-200 border-t-gray-800 rounded-full animate-spin" />
        </div>
    );

    const room = data.Rooms?.[0];
    const times = extractTimes(data.RateConditions ?? []);
    const allAmenities: string[] = room?.Amenities ?? [];
    const displayAmenities = showAllAmenities ? allAmenities : allAmenities.slice(0, 6);

    const nights = data.CheckInDate && data.CheckOutDate
        ? Math.max(1, Math.round(
            (new Date(data.CheckOutDate).getTime() - new Date(data.CheckInDate).getTime()) / 86400000
        ))
        : 1;

    const roomRate = room?.PriceBreakUp?.RoomRate ?? 0;
    const currency = room?.PriceBreakUp?.CurrencyCode || "INR";
    const fmt = (n: number) => fmtCurrency(n, currency);
    const serviceFee = Math.round(roomRate * 0.01);
    const cancelChargePct = room?.CancelPolicies?.[0]?.CancellationCharge ?? 0;
    const cancelChargeAmount = cancelChargePct > 0
        ? Math.round((data.NetAmount ?? 0) * cancelChargePct / 100)
        : 0;
    

    // Refund = total paid minus cancellation fee
    const totalPaid = data.NetAmount ?? 0;
    const refundAmount = Math.max(0, totalPaid - cancelChargeAmount);

    const freeCancelUntil = room?.CancelPolicies?.find(p => p.CancellationCharge === 0);
    const paidCancelFrom = room?.CancelPolicies?.find(p => p.CancellationCharge > 0);

    const isCancelled = data.HotelBookingStatus?.toLowerCase() === "cancelled";
    const pastDeadline = data.LastCancellationDate
        ? new Date() > new Date(data.LastCancellationDate)
        : false;

    const leadGuest = data.GuestInfo?.guestList?.find(g => g.isLeadGuest)
        ?? data.GuestInfo?.guestList?.[0];
    const initials = leadGuest
        ? `${leadGuest.firstName?.[0] ?? ""}${leadGuest.lastName?.[0] ?? ""}`.toUpperCase()
        : "?";

    const amenityButtons = [
        { label: "Free WiFi", icon: Wifi },
        { label: "Restaurant", icon: UtensilsCrossed },
        { label: "Fitness Center", icon: Dumbbell },
        { label: "Infinity Pool", icon: Waves },
        { label: "Free Parking", icon: ParkingCircle },
        { label: "24/7 Concierge", icon: HeadphonesIcon },
    ];

    const handleConfirmCancel = async () => {
        if (!bookingId || typeof bookingId !== "string") return;
        
        try {
            // Show loading state
            setIsCancelling(true);
            
            // Call cancel booking API
            const response = await cancelBooking(bookingId);
            
            if (response.success) {
                // Close dialog first
                setShowCancelDialog(false);
                
                // Refresh booking details to show updated status
                await fetchBookingDetails();
                
                // Show success message (you can add a toast notification here)
                console.log('Booking cancelled successfully:', response.message);
                
            } else {
                // Show error message
                console.error('Cancellation failed:', response.message);
                // Keep dialog open on error so user can try again
            }
        } catch (error) {
            console.error('Error cancelling booking:', error);
            // Keep dialog open on error so user can try again
        } finally {
            setIsCancelling(false);
        }
    };

    return (
        <div className="min-h-screen bg-white">

            {/* ── Cancel Booking Dialog ── */}
            <CancelBookingDialog
                open={showCancelDialog}
                onClose={() => setShowCancelDialog(false)}
                onConfirm={handleConfirmCancel}
                refundAmount={refundAmount}
                cancellationFee={cancelChargeAmount}
                currency={currency}
                isCancelling={isCancelling}
            />

            <div className="container mt-10 mb-10">

                {/* ── Two-column layout ── */}
                <div className="grid grid-cols-1 lg:grid-cols-[1fr_296px] gap-8 items-start">

                    {/* ─ LEFT ─ */}
                    <div>
                        <div className="mb-5">
                            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 leading-tight">
                                {data.HotelInfo?.HotelName ?? data.HotelName}
                            </h1>
                            <p className="flex items-start gap-1.5 text-sm text-gray-500 mt-1">
                                <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-gray-400" />
                                {data.HotelInfo?.Address ?? data.AddressLine1}
                            </p>
                        </div>

                        {/* About Property */}
                        <section className="mb-8">
                            <h2 className="text-xl font-semibold text-gray-900 mb-2">About Property</h2>
                            <div className="flex items-center gap-3 mb-3">
                                <span className="flex items-center gap-1 text-sm text-gray-500">
                                    <MapPin className="w-3.5 h-3.5 text-gray-400" />
                                    {data.City ?? "Mumbai, Maharashtra"}
                                </span>
                                {data.HotelInfo?.StarRating && (
                                    <>
                                        <span className="text-gray-300">·</span>
                                        <span className="flex items-center gap-1 text-sm font-semibold text-gray-800">
                                            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                                            {data.HotelInfo.StarRating}
                                        </span>
                                    </>
                                )}
                            </div>
                        </section>

                        {/* Amenities */}
                        <section className="mb-8">
                            <h2 className="text-xl font-semibold text-gray-900 mb-4">Amenities</h2>
                            <div className="grid grid-cols-3 gap-2">
                                {(allAmenities.length > 0
                                    ? displayAmenities.map(a => ({ label: a, icon: amenityIcon(a) }))
                                    : amenityButtons
                                ).map(({ label, icon: Icon }) => (
                                    <div
                                        key={label}
                                        className="flex items-center gap-2 border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-700"
                                    >
                                        <Icon className="w-4 h-4 text-gray-500 shrink-0" />
                                        {label}
                                    </div>
                                ))}
                            </div>
                            {allAmenities.length > 6 && (
                                <button
                                    onClick={() => setShowAllAmenities(v => !v)}
                                    className="mt-3 text-sm text-blue-600 hover:underline"
                                >
                                    {showAllAmenities ? "Show fewer" : `+${allAmenities.length - 6} more amenities`}
                                </button>
                            )}
                        </section>

                        {/* Hotel Details */}
                        <section className="mb-10">
                            <h2 className="text-2xl font-bold text-gray-900 mb-6 pb-4 border-b border-gray-200">
                                Hotel Details
                            </h2>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-8">

                                {/* Hotel Information */}
                                <div>
                                    <SectionLabel icon={Building2} title="Hotel Information" />
                                    <div>
                                        <DetailRow label="Booking Record ID" value={data.BookingId ?? "—"} />
                                        <DetailRow label="Hotel Code" value={data.HotelCode ?? "—"} />
                                        <DetailRow label="Currency" value={currency} />
                                    </div>
                                </div>

                                {/* Cancellation Policy */}
                                <div>
                                    <SectionLabel icon={ShieldAlert} title="Cancellation Policy" />
                                    <div>
                                        {freeCancelUntil && (
                                            <DetailRow
                                                label="Free Cancellation Until"
                                                value={fmtDateShort(freeCancelUntil.ToDate)}
                                            />
                                        )}
                                        <DetailRow
                                            label="Last Cancellation Deadline"
                                            value={fmtDateShort(data.LastCancellationDate)}
                                        />
                                        {paidCancelFrom && (
                                            <DetailRow
                                                label={`Cancellation After ${fmtDateShort(paidCancelFrom.FromDate)}`}
                                                value={<span className="text-gray-600">Charge Applicable</span>}
                                            />
                                        )}
                                    </div>
                                </div>

                                {/* Room Amenities */}
                                {allAmenities.length > 0 && (
                                    <div className="sm:col-span-2">
                                        <SectionLabel icon={Sparkles} title="Room Amenities" />
                                        <div className="grid grid-cols-2 gap-x-8 gap-y-1.5">
                                            {allAmenities.slice(0, 12).map(a => (
                                                <div key={a} className="flex items-start gap-2 text-sm text-gray-700">
                                                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-gray-400 shrink-0" />
                                                    {a}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* Hotel Policy */}
                                <div>
                                    <SectionLabel icon={Clock} title="Hotel Policy" />
                                    <div>
                                        <DetailRow label="Check-in" value={times.checkIn} />
                                        <DetailRow label="Check-out" value={times.checkOut} />
                                        <DetailRow label="Minimum Check-In Age" value={`${times.minAge} Years`} />
                                        <DetailRow label="Accepted ID" value="Passport or Emirates ID" />
                                        <DetailRow label="Cards Accepted" value="Yes" />
                                        <DetailRow label="Cash / Debit Cards" value="Not Accepted" />
                                        <DetailRow label="Pets" value="Not Allowed" />
                                    </div>
                                </div>

                                {/* Booking Validation */}
                                <div>
                                    <SectionLabel icon={CreditCard} title="Booking Validation" />
                                    <div>
                                        <DetailRow label="PAN Mandatory" value={<BoolVal val="Yes" />} />
                                        <DetailRow label="Passport Mandatory" value={<BoolVal val="No" />} />
                                        <DetailRow label="Corporate Booking Allowed" value={<BoolVal val="No" />} />
                                        <DetailRow label="Same Name Allowed" value={<BoolVal val="Yes" />} />
                                        <DetailRow label="Special Characters Allowed" value={<BoolVal val="No" />} />
                                        <DetailRow label="Name Length" value="1 – 50 Characters" />
                                        <DetailRow label="Pets" value="Not Allowed" />
                                    </div>
                                </div>
                            </div>
                        </section>
                    </div>

                    {/* ─ RIGHT (sticky pricing card) ─ */}
                    <div className="sticky top-6">

                        {/* Guest Information */}
                        {data.GuestInfo && (
                            <section className="mb-8">
                                <div className="bg-white border border-gray-200 rounded-2xl p-6">
                                    <h3 className="text-lg font-bold text-gray-900 mb-5">Guest Information</h3>
                                    {leadGuest && (
                                        <>
                                            <div className="flex items-center gap-3 pb-5 mb-5 border-b border-gray-100">
                                                <div className="w-11 h-11 rounded-full bg-gray-900 flex items-center justify-center shrink-0">
                                                    <span className="text-sm font-bold text-white">{initials}</span>
                                                </div>
                                                <div>
                                                    <div className="flex items-center gap-2">
                                                        <span className="text-sm font-semibold text-gray-900">
                                                            {leadGuest.title} {leadGuest.firstName} {leadGuest.lastName}
                                                        </span>
                                                        {leadGuest.isLeadGuest && (
                                                            <span className="text-xs font-medium text-blue-600 border border-blue-300 bg-blue-50 px-2 py-0.5 rounded-full">
                                                                Lead
                                                            </span>
                                                        )}
                                                    </div>
                                                    {leadGuest.phone && (
                                                        <p className="text-sm text-gray-500 mt-0.5">{leadGuest.phone}</p>
                                                    )}
                                                </div>
                                            </div>
                                            <div className="space-y-3">
                                                {leadGuest.email && (
                                                    <div className="flex items-center gap-2">
                                                        <span className="text-sm font-semibold text-gray-900 w-24 shrink-0">Email:</span>
                                                        <span className="text-sm text-gray-500">{leadGuest.email}</span>
                                                    </div>
                                                )}
                                                <div className="flex items-center gap-2">
                                                    <span className="text-sm font-semibold text-gray-900 w-24 shrink-0">Guests:</span>
                                                    <span className="text-sm text-gray-500">
                                                        {String(data.GuestInfo.adults).padStart(2, "0")} Adults
                                                        {data.GuestInfo.children > 0 ? `, ${String(data.GuestInfo.children).padStart(2, "0")} Children` : ""}
                                                    </span>
                                                </div>
                                                {data.CheckInDate && (
                                                    <div className="flex items-center gap-2">
                                                        <span className="text-sm font-semibold text-gray-900 w-24 shrink-0">Check-In:</span>
                                                        <span className="text-sm text-gray-500">{fmtDate(data.CheckInDate)}</span>
                                                    </div>
                                                )}
                                                {data.CheckOutDate && (
                                                    <div className="flex items-center gap-2">
                                                        <span className="text-sm font-semibold text-gray-900 w-24 shrink-0">Check-Out:</span>
                                                        <span className="text-sm text-gray-500">{fmtDate(data.CheckOutDate)}</span>
                                                    </div>
                                                )}
                                                <div className="flex items-center gap-2">
                                                    <span className="text-sm font-semibold text-gray-900 w-24 shrink-0">Duration:</span>
                                                    <span className="text-sm text-gray-500">{nights} Night{nights !== 1 ? "s" : ""}</span>
                                                </div>
                                            </div>
                                        </>
                                    )}
                                </div>
                            </section>
                        )}

                        <div className="border border-gray-200 rounded-2xl overflow-hidden shadow-sm">

                            {/* Rate header */}
                            <div className="px-5 pt-5 pb-4 border-b border-gray-100">
                                <div className="flex items-baseline gap-1.5 mb-0.5">
                                    <span className="text-2xl font-bold text-gray-900">{fmt(roomRate)}</span>
                                    <span className="text-sm text-gray-500">/ night</span>
                                </div>
                                <p className="text-sm font-medium text-gray-700">
                                    {room?.RoomTypeName ?? "Deluxe Room (or Standard Triple Room)"}
                                </p>
                                <p className="text-xs text-gray-400 mt-0.5">
                                    {nights} nights · {data.CheckInDate ? fmtDate(data.CheckInDate) : "—"} – {data.CheckOutDate ? fmtDate(data.CheckOutDate) : "—"}
                                </p>
                            </div>

                            {/* Line items */}
                            <div className="px-5 py-4 space-y-3 border-b border-gray-100">
                                <div className="flex justify-between text-sm text-gray-700">
                                    <span>{fmt(roomRate)} × {nights} nights</span>
                                    <span>{fmt(roomRate * nights)}</span>
                                </div>
                                <div className="flex justify-between text-sm text-gray-700">
                                    <span>Service fee</span>
                                    <span>{fmt(serviceFee)}</span>
                                </div>
                                {cancelChargeAmount > 0 && (
                                    <div className="flex justify-between text-sm text-gray-700">
                                        <span>Cancellation Charges</span>
                                        <span>{fmt(cancelChargeAmount)}</span>
                                    </div>
                                )}
                            </div>

                            {/* Total */}
                            <div className="px-5 py-4 flex justify-between items-center border-b border-gray-100">
                                <span className="text-sm font-bold text-gray-900">Total</span>
                                <span className="text-sm font-bold text-gray-900">{fmt(totalPaid)}</span>
                            </div>

                            {/* Info notice */}
                            <div className="px-5 py-4 border-b border-gray-100">
                                <div className="flex items-start gap-2.5 bg-gray-50 border border-gray-200 rounded-xl px-4 py-3">
                                    <Info className="w-4 h-4 text-gray-400 mt-0.5 shrink-0" />
                                    <p className="text-xs text-gray-500 italic leading-snug">
                                        Full cancellation charges apply for early check-out.
                                    </p>
                                </div>
                            </div>

                            {/* Cancel button */}
                            <div className="px-5 py-4">
                                {isCancelled ? (
                                    <div className="w-full py-3.5 rounded-xl text-sm font-semibold text-center text-red-400 bg-red-50 border border-red-100">
                                        Booking Cancelled
                                    </div>
                                ) : pastDeadline ? (
                                    <div className="w-full py-3.5 rounded-xl text-sm font-semibold text-center text-gray-400 bg-gray-100">
                                        Cancellation Period Ended
                                    </div>
                                ) : (
                                    <Button
                                        onClick={() => setShowCancelDialog(true)}
                                        className="w-full"
                                    >
                                        Cancel Booking
                                    </Button>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BookingDetailsPage;