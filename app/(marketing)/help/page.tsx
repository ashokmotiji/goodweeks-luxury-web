"use client";

import React, { useState } from "react";
import { Search, CreditCard, Building2, Plane, User, Wrench, ConciergeBell } from "lucide-react";
import HelpCategoryCard from "@/features/help/components/HelpCategoryCard";
import HelpTopicItem from "@/features/help/components/HelpTopicItem";
import InputField from "@/components/form/InputField";
import Button from "@/components/ui/Button";

const HelpCenterPage = () => {
    const [searchQuery, setSearchQuery] = useState("");

    const categories = [
        {
            icon: ConciergeBell,
            title: "Booking & Reservations",
            description: "Manage, modify, or cancel your hotel and flight bookings.",
        },
        {
            icon: CreditCard,
            title: "Payments & Refunds",
            description: "Payment methods, refund timelines, and invoice details.",
        },
        {
            icon: Building2,
            title: "Hotel Policies",
            description: "Check-in times, cancellation policies, room details, and amenities.",
        },
        {
            icon: Plane,
            title: "Flights Support",
            description: "Changes, baggage policies, cancellations, and airline guidelines.",
        },
        {
            icon: User,
            title: "Account & Profile",
            description: "Login issues, profile updates, saved trips, and security settings.",
        },
        {
            icon: Wrench,
            title: "Technical Support",
            description: "Website errors, payment failures, and troubleshooting.",
        },
    ];

    const popularTopics = [
        {
            question: "How do I cancel my hotel booking?",
            answer: "You can cancel your reservation from the \"My Trips\" section. Cancellation charges may apply depending on the property's policy.",
        },
        {
            question: "When will I receive my refund?",
            answer: "Refunds are processed within 5-7 business days after cancellation approval and may vary based on your payment method.",
        },
        {
            question: "How do I download my invoice?",
            answer: "Open your booking in \"My Trips\" and select \"Download Invoice\" to get your payment receipt.",
        },
        {
            question: "Why was my payment declined?",
            answer: "Payment failures can occur due to bank restrictions, insufficient funds, or incorrect card details. Please try again or use another method.",
        },
        {
            question: "How do I contact the hotel directly?",
            answer: "Hotel contact details are available in your booking confirmation under \"Property Information.\"",
        },
        {
            question: "Can I request early check-in or late check-out?",
            answer: "You can submit special requests from your booking page. Approval is subject to hotel availability.",
        },
    ];

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        console.log("Searching for:", searchQuery);
    };

    const handleViewArticles = (category: string) => {
        console.log("View articles for:", category);
    };

    const handleTopicClick = (question: string) => {
        console.log("Clicked topic:", question);
    };

    return (
        <div className="container">
            {/* Header Section */}
            <section className="pt-6 sm:pt-8 lg:pt-[30px] pb-8 sm:pb-10">
                <div className="max-w-2xl">
                    <h1 className="text-2xl sm:text-3xl lg:text-[36px] font-bold text-[#0A0A0A] mb-4">
                        Hi, how can we help?
                    </h1>
                    <p className="text-base sm:text-[20px] sm:leading-[24px] text-[#999999] mb-6 sm:mb-8">
                        Find answers to your questions or explore support topics related to your bookings, payments, and account.
                    </p>

                    {/* Search Bar */}
                    <form onSubmit={handleSearch} className="relative">
                        <div className="relative w-1/2">
                            <InputField
                                placeholder="Search for help (e.g., cancel booking, refund status, invoice)"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full  "
                                inputClassName="!pl-4 !pr-12 !pt-2 !pb-2 !text-sm"
                                border="!rounded-full !bg-[#F3F4F6] !border-0"
                            />
                            <Button
                                type="submit"
                                size="md"
                                icon={<Search className="w-4 h-4 text-white" />}
                                className="!absolute !pl-2 !right-3 !top-1/2 -translate-y-1/2 !w-8 !h-8 !bg-[#0A0A0A] !rounded-full !flex !items-center !justify-center hover:!opacity-80 transition-opacity"
                            >
                                {null}
                            </Button>
                        </div>
                    </form>
                </div>
            </section>

            {/* Categories Section */}
            <section className="container pb-5 sm:pb-7 lg:pb-7">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                    {categories.map((category) => (
                        <HelpCategoryCard
                            key={category.title}
                            icon={category.icon}
                            title={category.title}
                            description={category.description}
                            onViewArticles={() => handleViewArticles(category.title)}
                        />
                    ))}
                </div>
            </section>

            {/* Popular Help Topics Section */}
            <section className="container">
                <div className=" py-4 sm:py-6 lg:py-6">
                    <div className="mb-6 sm:mb-8">
                        <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-bold text-[#0A0A0A] mb-4">
                            Popular Help Topics
                        </h2>
                        <p className="text-[20px] leading-[24px] text-[#999999]">
                            Answers to the most commonly asked questions.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 lg:gap-x-8">
                        {/* Column 1 */}
                        <div>
                            <HelpTopicItem
                                question={popularTopics[0].question}
                                answer={popularTopics[0].answer}
                                onClick={() => handleTopicClick(popularTopics[0].question)}
                            />
                            <HelpTopicItem
                                question={popularTopics[3].question}
                                answer={popularTopics[3].answer}
                                onClick={() => handleTopicClick(popularTopics[3].question)}
                            />
                        </div>

                        {/* Column 2 */}
                        <div>
                            <HelpTopicItem
                                question={popularTopics[1].question}
                                answer={popularTopics[1].answer}
                                onClick={() => handleTopicClick(popularTopics[1].question)}
                            />
                            <HelpTopicItem
                                question={popularTopics[4].question}
                                answer={popularTopics[4].answer}
                                onClick={() => handleTopicClick(popularTopics[4].question)}
                            />
                        </div>

                        {/* Column 3 */}
                        <div>
                            <HelpTopicItem
                                question={popularTopics[2].question}
                                answer={popularTopics[2].answer}
                                onClick={() => handleTopicClick(popularTopics[2].question)}
                            />
                            <HelpTopicItem
                                question={popularTopics[5].question}
                                answer={popularTopics[5].answer}
                                onClick={() => handleTopicClick(popularTopics[5].question)}
                            />
                        </div>
                    </div>
                </div>
            </section>

        </div>
    );
};

export default HelpCenterPage;
