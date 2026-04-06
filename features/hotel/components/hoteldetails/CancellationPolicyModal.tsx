"use client";

import { X } from "lucide-react";
import { CancelPolicy } from "@/features/hotel/types/search.types";

export interface CancellationPolicyModalProps {
    isOpen: boolean;
    onClose: () => void;
    roomName: string;
    cancelPolicies: CancelPolicy[];
}

const CancellationPolicyModal = ({ isOpen, onClose, roomName, cancelPolicies }: CancellationPolicyModalProps) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/50 backdrop-blur-sm"
                onClick={onClose}
            />

            {/* Modal */}
            <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-lg mx-4 overflow-hidden">
                {/* Header */}
                <div className="flex items-center justify-between p-4 border-b border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-900">
                        Cancellation Policy
                    </h3>
                    <button
                        onClick={onClose}
                        className="p-1.5 rounded-full hover:bg-gray-100 transition-colors"
                    >
                        <X size={20} className="text-gray-500" />
                    </button>
                </div>

                {/* Content */}
                <div className="p-4 max-h-[70vh] overflow-y-auto">
                    {/* Room Name */}
                    <p className="text-sm text-gray-700 mb-4 font-medium">
                        {roomName}
                    </p>

                    {/* Policy Table */}
                    <div className="border border-gray-200 rounded-lg overflow-hidden mb-4">
                        <table className="w-full text-sm">
                            <thead className="bg-gray-100">
                                <tr>
                                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 border-b border-gray-200">
                                        Cancelled on or After
                                    </th>
                                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 border-b border-gray-200">
                                        Cancelled on or Before
                                    </th>
                                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 border-b border-gray-200">
                                        Cancelled Charges
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                {cancelPolicies.length > 0 ? (
                                    cancelPolicies.map((policy, index) => (
                                        <tr key={index}>
                                            <td className="px-4 py-3 text-sm text-gray-700">{policy.FromDate}</td>
                                            <td className="px-4 py-3 text-sm text-gray-700">-</td>
                                            <td className="px-4 py-3 text-sm text-gray-700">
                                                {policy.ChargeType.toLowerCase() === 'percentage'
                                                    ? `${policy.CancellationCharge}%`
                                                    : `₹${policy.CancellationCharge}`}
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={3} className="px-4 py-3 text-sm text-gray-500 text-center">
                                            No cancellation policy available
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Notes */}
                    <ul className="space-y-2 text-xs text-gray-600 list-disc list-inside">
                        <li>
                            No show will attract full cancellation charge unless otherwise specified.
                        </li>
                        <li>
                            Early check out will attract full cancellation charges unless otherwise specified.
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default CancellationPolicyModal;
