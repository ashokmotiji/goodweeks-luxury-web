"use client";

import { useEffect, useState } from "react";
import { Info, X } from "lucide-react";
import Button from "@/components/ui/Button";
import { fmtCurrency } from "@/features/booking/utils/Booking.utils";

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

    useEffect(() => {
        if (!open) setAgreed(false);
    }, [open]);

    if (!open) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4"
            onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
        >
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-7 relative animate-in fade-in zoom-in-95 duration-200">

                {/* Close */}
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

                {/* Actions */}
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

export default CancelBookingDialog;