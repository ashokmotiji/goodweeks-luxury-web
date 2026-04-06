"use client";
import { X } from "lucide-react";
import { useEffect } from "react";
import Button from "./Button";

interface PopupLayoutProps {
    children: React.ReactNode;
    onClose: () => void;
    title?: string;
    maxWidth?: string;
}

const PopupLayout = ({ children, onClose, title, maxWidth = "480px" }: PopupLayoutProps) => {
    // Prevent body scroll while open
    useEffect(() => {
        document.body.style.overflow = "hidden";
        return () => { document.body.style.overflow = ""; };
    }, []);

    return (
        <div
            className="fixed h-[100vh] inset-0 z-[9999] flex items-center justify-center"
            onClick={(e) => e.target === e.currentTarget && onClose?.()}
            role="dialog"
            aria-modal="true"
        >
            {/* Dark blurred backdrop overlay */}
            <div className="absolute inset-0 bg-black/60 backdrop-blur-xs" />

            {/* Modal Card */}
            <div
                className="relative z-10 w-full mx-4 bg-white rounded-2xl shadow-2xl overflow-hidden"
                style={{ maxWidth }}
            >
                {/* Common Header with Title and Close Button */}
                <div className="flex items-center justify-between pt-4 sm:pt-5 px-4 sm:px-6 lg:px-8 pb-3 sm:pb-3.5 border-b border-[rgba(230,230,230,1)]">
                    {title && (
                        <h2 className="text-xl sm:text-2xl font-semibold tracking-tight">
                            {title}
                        </h2>
                    )}
                    <Button
                        onClick={onClose}
                        aria-label="Close"
                        size="md"
                        className="!text-xl !text-gray-500 hover:!text-gray-900 transition-colors !leading-none !ml-auto !p-1 !bg-transparent !border-0"
                    >
                        <X size={24} className="text-[#000000]" />
                    </Button>
                </div>

                {/* Content */}
                <div className="pt-6 sm:pt-8 lg:pt-10 px-4 sm:px-5 lg:px-7 pb-4 sm:pb-5">
                    {children}
                </div>
            </div>
        </div>
    );
};

export default PopupLayout;
