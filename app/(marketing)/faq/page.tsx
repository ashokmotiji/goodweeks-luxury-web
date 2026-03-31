"use client";

import React, { useState } from "react";
import { Search } from "lucide-react";
import InputField from "@/components/form/InputField";
import FAQAccordion from "@/features/faq/components/Faqaccordion";
import { GENERAL_FAQS } from "@/features/faq/constants/faq.constants";
import Button from "@/components/ui/Button";


const FAQPage = () => {
    const [searchQuery, setSearchQuery] = useState("");

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        console.log("Searching for:", searchQuery);
    };

    return (
        <div className="min-h-screen bg-white mt-10">
            {/* Header Section */}
            <section className="container">
                <div className="max-w-2xl">
                    <h1 className="text-2xl sm:text-3xl lg:text-[36px] lg:leading-[40px] font-bold text-[#0A0A0A] mb-4">
                        Frequently Asked Questions(FAQ’S)
                    </h1>
                    <p className="text-base sm:text-[20px] sm:leading-[24px] text-[#999999] mb-6 sm:mb-8">
                        Find quick answers to common questions about bookings, payments, cancellations, and your account.
                    </p>

                    {/* Search Bar */}
                    <form onSubmit={handleSearch} className="relative">
                        <div className="relative w-1/2 border border-black-500 rounded-full ">
                            <InputField
                                placeholder="Search FAQs (e.g., refund, cancellation, invoice)"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full"
                                inputClassName="!pl-4 !pt-1 !pb-1 !pr-12 !text-sm"
                                border="!rounded-full !bg-[#F3F4F6] !border-0"
                            />
                            <div className="absolute right-1 top-1/2 -translate-y-1/2">
                                <Button
                                    type="submit"
                                    size="sm"
                                    icon={<Search className="w-4 h-4 text-white" />}
                                    className="!rounded-full !bg-black !p-1 !min-w-0 !w-auto aspect-square"
                                >
                                    {null}
                                </Button>
                            </div>
                        </div>
                    </form>
                    <FAQAccordion
                        // title="General Questions"
                        items={GENERAL_FAQS}
                        allowMultiple={false}   // set true to allow multiple open at once
                        defaultOpen={[0]}       // first item open by default
                    />
                </div>
            </section>
        </div>
    );
};

export default FAQPage;
