import { Info } from "lucide-react";
import Button from "@/components/ui/Button";
import { fmtDate, fmtCurrency } from "@/features/booking/utils/Booking.utils";
import { BookingDetailResponse } from "@/features/booking/types/bookingdetail.types";

interface PricingSummaryCardProps {
    data: NonNullable<BookingDetailResponse["data"]>;
    nights: number;
    roomRate: number;
    serviceFee: number;
    totalPaid: number;
    cancelChargeAmount: number;
    currency: string;
    isCancelled: boolean;
    pastDeadline: boolean;
    onCancelClick: () => void;
}

const PricingSummaryCard = ({
    data,
    nights,
    roomRate,
    serviceFee,
    totalPaid,
    cancelChargeAmount,
    currency,
    isCancelled,
    pastDeadline,
    onCancelClick,
}: PricingSummaryCardProps) => {
    const fmt = (n: number) => fmtCurrency(n, currency);
    const room = data.Rooms?.[0];

    return (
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
                    {nights} nights · {data.CheckInDate ? fmtDate(data.CheckInDate) : "—"} –{" "}
                    {data.CheckOutDate ? fmtDate(data.CheckOutDate) : "—"}
                </p>
            </div>

            {/* Line items */}
            <div className="px-5 py-4 space-y-3 border-b border-gray-100">
                <LineItem label={`${fmt(roomRate)} × ${nights} nights`} value={fmt(roomRate * nights)} />
                <LineItem label="Service fee"                            value={fmt(serviceFee)} />
                {cancelChargeAmount > 0 && (
                    <LineItem label="Cancellation Charges" value={fmt(cancelChargeAmount)} />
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

            {/* Cancel button / status */}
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
                    <Button onClick={onCancelClick} className="w-full">
                        Cancel Booking
                    </Button>
                )}
            </div>
        </div>
    );
};

// Local helper
const LineItem = ({ label, value }: { label: string; value: string }) => (
    <div className="flex justify-between text-sm text-gray-700">
        <span>{label}</span>
        <span>{value}</span>
    </div>
);

export default PricingSummaryCard;