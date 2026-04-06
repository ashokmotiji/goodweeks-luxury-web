import {
    Building2, ShieldAlert, Sparkles, Clock, CreditCard,
} from "lucide-react";
import { DetailRow, SectionLabel } from "@/features/booking/bookingdetails/Bookingprimitives";
import { fmtDateShort, extractTimes } from "@/features/booking/utils/Booking.utils";
import { BookingDetailResponse } from "@/features/booking/types/bookingdetail.types";

interface HotelDetailsProps {
    data: NonNullable<BookingDetailResponse["data"]>;
    currency: string;
}

const HotelDetails = ({ data, currency }: HotelDetailsProps) => {
    const room = data.Rooms?.[0];
    const times = extractTimes(data.RateConditions ?? []);
    const allAmenities: string[] = room?.Amenities ?? [];

    const freeCancelUntil = room?.CancelPolicies?.find(p => p.CancellationCharge === 0);
    const paidCancelFrom  = room?.CancelPolicies?.find(p => p.CancellationCharge > 0);

    return (
        <section className="mb-10 mt-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 pb-4 border-b border-gray-200">
                Hotel Details
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-8">

                {/* Hotel Information */}
                <div>
                    <SectionLabel icon={Building2} title="Hotel Information" />
                    <DetailRow label="Booking Record ID" value={data.BookingId ?? "—"} />
                    <DetailRow label="Hotel Code"        value={data.HotelCode ?? "—"} />
                    <DetailRow label="Currency"          value={currency} />
                </div>

                {/* Cancellation Policy */}
                <div>
                    <SectionLabel icon={ShieldAlert} title="Cancellation Policy" />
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
                    <DetailRow label="Check-in"              value={times.checkIn} />
                    <DetailRow label="Check-out"             value={times.checkOut} />
                    <DetailRow label="Minimum Check-In Age"  value={`${times.minAge} Years`} />
                    <DetailRow label="Accepted ID"           value="Passport or Emirates ID" />
                    <DetailRow label="Cards Accepted"        value="Yes" />
                    <DetailRow label="Cash / Debit Cards"    value="Not Accepted" />
                    <DetailRow label="Pets"                  value="Not Allowed" />
                </div>

                {/* Booking Validation */}
                <div>
                    <SectionLabel icon={CreditCard} title="Booking Validation" />
                    <DetailRow label="PAN Mandatory"               value="Yes" />
                    <DetailRow label="Passport Mandatory"          value="No" />
                    <DetailRow label="Corporate Booking Allowed"   value="No" />
                    <DetailRow label="Same Name Allowed"           value="Yes" />
                    <DetailRow label="Special Characters Allowed"  value="No" />
                    <DetailRow label="Name Length"                 value="1 – 50 Characters" />
                    <DetailRow label="Pets"                        value="Not Allowed" />
                </div>
            </div>
        </section>
    );
};

export default HotelDetails;