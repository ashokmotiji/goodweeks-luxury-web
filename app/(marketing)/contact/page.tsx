"use client";

import React, { useState } from "react";
import { Phone, Mail } from "lucide-react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import ContactSupportCard from "@/features/contact/components/ContactSupportCard";
import InputField from "@/components/form/InputField";
import TextArea from "@/components/form/TextArea";
import Button from "@/components/ui/Button";

const contactSchema = z.object({
    name: z.string().min(1, "Name is required").min(2, "Name must be at least 2 characters"),
    email: z
        .string()
        .min(1, "Email is required")
        .email("Please enter a valid email address"),
    mobile: z.string().min(1, "Mobile number is required"),
    message: z.string().min(1, "Message is required").min(10, "Message must be at least 10 characters"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

const ContactPage = () => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const {
        handleSubmit,
        control,
        formState: { errors },
        reset,
    } = useForm<ContactFormValues>({
        resolver: zodResolver(contactSchema),
        defaultValues: {
            name: "",
            email: "",
            mobile: "",
            message: "",
        },
    });

    const onSubmit = async (data: ContactFormValues) => {
        setIsSubmitting(true);

        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1500));

        console.log("Contact form submitted:", data);
        setIsSubmitting(false);
        setIsSubmitted(true);
        reset();

        // Reset success message after 5 seconds
        setTimeout(() => setIsSubmitted(false), 5000);
    };

    return (
        <div className="min-h-screen bg-white">
            {/* Header Section */}
            <section className="container lg:py-7">
                <h1 className="text-3xl sm:text-4xl lg:text-[36px] lg:leading-[40px] font-bold text-[#0A0A0A] mb-3 sm:mb-4">
                    Contact Us
                </h1>
                <p className="text-base text-[20px] leading-[24px] text-[#999999] leading-relaxed">
                    Our support team is here to assist you with bookings, cancellations, payments, and more.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 max-w-3xl mt-[30px]">
                    <ContactSupportCard
                        icon={Phone}
                        title="Call Support"
                        primaryText="+91 98765 43210"
                        secondaryText="Available 24/7"
                    />
                    <ContactSupportCard
                        icon={Mail}
                        title="Email Support"
                        primaryText="support@goodweeks.com"
                        secondaryText="Response within 24 hours"
                    />
                </div>
            </section>

            {/* Contact Form Section */}
            <section className="bg-gray-50">
                <div className="container py-10 sm:py-8 lg:py-14">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-49 items-center ">
                        {/* Left Side - Info */}
                        <div className="sm:pl-9 lg:pl-15">
                            <p className="text-[16px] leading-[20px] sm:text-[20px] sm:leading-[24px] text-[#0A0A0A] mb-3 sm:mb-4 flex items-center">
                                <span className="inline-block w-1.5 h-1.5 bg-[#0A0A0A] rounded-full mr-2"></span>
                                Get in Touch With Goodweeks
                            </p>
                            <h2 className="text-2xl sm:text-3xl lg:text-[42px] lg:leading-[46px] font-bold text-[#000000] mb-3 sm:mb-4 ">
                                Drop a Message to Our Support Team
                            </h2>
                            <p className="text-sm sm:text-base text-[#4B4B4D] mt-10 ">
                                Have questions about your booking, cancellation, or payment? Our support team is here to help. Send us a message and we&apos;ll get back to you as soon as possible to make your travel experience smooth and stress-free.
                            </p>
                        </div>

                        {/* Right Side - Form */}
                        {isSubmitted ? (
                            <div className="text-center py-8 sm:py-12">
                                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-2">Message Sent!</h3>
                                <p className="text-gray-500">We&apos;ll get back to you within 24 hours.</p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 sm:space-y-6 sm:pr-3 lg:pr-6">
                                {/* Name Field */}
                                <Controller
                                    name="name"
                                    control={control}
                                    render={({ field, fieldState }) => (
                                        <InputField
                                            placeholder="Your full name"
                                            value={field.value}
                                            onChange={field.onChange}
                                            error={fieldState.error?.message}
                                            required
                                        />
                                    )}
                                />

                                {/* Email and Mobile Row */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <Controller
                                        name="email"
                                        control={control}
                                        render={({ field, fieldState }) => (
                                            <InputField
                                                type="email"
                                                placeholder="your@email.com"
                                                value={field.value}
                                                onChange={field.onChange}
                                                error={fieldState.error?.message}
                                                required
                                            />
                                        )}
                                    />
                                    <Controller
                                        name="mobile"
                                        control={control}
                                        render={({ field, fieldState }) => (
                                            <InputField
                                                type="tel"
                                                placeholder="+91 98765 43210"
                                                value={field.value}
                                                onChange={field.onChange}
                                                error={fieldState.error?.message}
                                                required
                                            />
                                        )}
                                    />
                                </div>

                                {/* Message Field */}
                                <Controller
                                    name="message"
                                    control={control}
                                    render={({ field, fieldState }) => (
                                        <TextArea
                                            placeholder="How can we help you?"
                                            value={field.value}
                                            onChange={field.onChange}
                                            error={fieldState.error?.message}
                                            rows={4}
                                            required
                                        />
                                    )}
                                />

                                {/* Submit Button */}
                                <Button
                                    type="submit"
                                    size="md"
                                    className="w-full py-3.5 sm:py-4  mt-4"
                                >
                                    {isSubmitting ? "Sending..." : "Submit"}
                                </Button>
                            </form>
                        )}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default ContactPage;
