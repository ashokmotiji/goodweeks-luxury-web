"use client";

import React, { useState } from "react";
import { Search, CreditCard, Building2, Plane, User, Wrench, ConciergeBell } from "lucide-react";
import HelpCategoryCard from "@/features/help/components/HelpCategoryCard";
import HelpTopicItem from "@/features/help/components/HelpTopicItem";
import InputField from "@/components/form/InputField";
import Button from "@/components/ui/Button";
import { useRouter } from "next/navigation";

const HelpCenterPage = () => {
    const [searchQuery, setSearchQuery] = useState("");
    const router = useRouter();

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
        <div>
            <div className="container mt-8">
                {/* Header Section */}
                <div className="max-w-2xl">
                    <h1 className="text-2xl sm:text-3xl lg:text-[36px] font-bold text-[#0A0A0A] mb-4">
                        Hi, how can we help?
                    </h1>
                    <p className="text-base sm:text-[20px] sm:leading-[24px] text-[#999999] mb-6 sm:mb-8">
                        Find answers to your questions or explore support topics related to your bookings, payments, and account.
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
                </div>

                {/* Categories Section */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mt-8">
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

                {/* Popular Help Topics Section */}
                {/* Popular Help Topics Section */}
                <div className="py-4 sm:py-6 lg:py-6">
                    <div className="mb-6 sm:mb-8">
                        <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-bold text-[#0A0A0A] mb-4">
                            Popular Help Topics
                        </h2>
                        <p className="text-[20px] leading-[24px] text-[#999999]">
                            Answers to the most commonly asked questions.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 lg:gap-x-8 items-start min-w-0">
                        {popularTopics.map((topic) => (
                            <div key={topic.question} className="min-w-0 overflow-hidden">
                                <HelpTopicItem
                                    question={topic.question}
                                    answer={topic.answer}
                                    onClick={() => handleTopicClick(topic.question)}
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            {/* Still Need Help Section */}
            <div className="relative w-full h-[400px] overflow-hidden mt-8 mb-8">
                {/* Background Image */}
                <img
                    src="/images/help_center.jpg"
                    alt="Support team"
                    className="absolute inset-0 w-full h-full object-cover"
                />

                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-black/50" />

                {/* Content */}
                <div className="container relative z-10 flex flex-col justify-center h-full">
                    <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-bold text-white mb-3">
                        Still need help?
                    </h2>
                    <p className="text-sm sm:text-base text-white/80 mb-6 italic max-w-prose">
                        Our dedicated support team is available to help you resolve any booking, payment, or account-related concerns with prompt and reliable assistance.
                    </p>
                    <Button onClick={() => router.push("/contact")} className="w-fit bg-white text-black font-medium text-sm px-6 py-3 rounded-md hover:bg-gray-100 transition-colors">
                        Contact Support
                    </Button>
                </div>
                
            </div>
        </div>
    );
};

export default HelpCenterPage;
