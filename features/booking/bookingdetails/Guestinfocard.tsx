import { fmtDate } from "@/features/booking/utils/Booking.utils";
import { BookingDetailResponse } from "@/features/booking/types/bookingdetail.types";

interface GuestInfoCardProps {
    guestInfo: NonNullable<BookingDetailResponse["data"]>["GuestInfo"];
    checkInDate?: string;
    checkOutDate?: string;
    nights: number;
}

const GuestInfoCard = ({ guestInfo, checkInDate, checkOutDate, nights }: GuestInfoCardProps) => {
    if (!guestInfo) return null;

    const leadGuest =
        guestInfo.guestList?.find(g => g.isLeadGuest) ?? guestInfo.guestList?.[0];

    const initials = leadGuest
        ? `${leadGuest.firstName?.[0] ?? ""}${leadGuest.lastName?.[0] ?? ""}`.toUpperCase()
        : "?";

    return (
        <section className="mb-8">
            <div className="bg-white border border-gray-200 rounded-2xl p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-5">Guest Information</h3>

                {leadGuest && (
                    <>
                        {/* Lead guest row */}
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

                        {/* Details */}
                        <div className="space-y-3">
                            {leadGuest.email && (
                                <Row label="Email" value={leadGuest.email} />
                            )}
                            <Row
                                label="Guests"
                                value={`${String(guestInfo.adults).padStart(2, "0")} Adults${
                                    guestInfo.children > 0
                                        ? `, ${String(guestInfo.children).padStart(2, "0")} Children`
                                        : ""
                                }`}
                            />
                            {checkInDate  && <Row label="Check-In"  value={fmtDate(checkInDate)} />}
                            {checkOutDate && <Row label="Check-Out" value={fmtDate(checkOutDate)} />}
                            <Row label="Duration" value={`${nights} Night${nights !== 1 ? "s" : ""}`} />
                        </div>
                    </>
                )}
            </div>
        </section>
    );
};

// Local helper — only used inside this card
const Row = ({ label, value }: { label: string; value: string }) => (
    <div className="flex items-center gap-2">
        <span className="text-sm font-semibold text-gray-900 w-24 shrink-0">{label}:</span>
        <span className="text-sm text-gray-500">{value}</span>
    </div>
);

export default GuestInfoCard;