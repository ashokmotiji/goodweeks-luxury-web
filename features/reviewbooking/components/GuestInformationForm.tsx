"use client";

import { useImperativeHandle, useMemo } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { PreBookValidationInfo } from "@/features/booking/types/prebook.types";
import { HotelPassenger } from "@/features/booking/types/booking.types";
import { removeEmptyValues } from "@/lib/helpers";
import InputField from "@/components/form/InputField";
import PhoneNumberField from "@/components/form/PhoneNumberField";
import Selection, { SelectionOption } from "@/components/form/Selection";

import { Room } from "@/components/form/GuestSection";
import { defaultStyles } from "../constants/constants";

interface GuestInformationFormProps {
    validationInfo: PreBookValidationInfo;
    onSubmit: (passengers: HotelPassenger[]) => void;
    isLoading: boolean;
    roomData: Room[];
    triggerSubmit?: boolean;
}

const GuestInformationForm = (
    ({ validationInfo, onSubmit, roomData, triggerSubmit }: GuestInformationFormProps) => {
        // Build room structure from actual roomData
        const roomsData = useMemo(() => {
            if (!roomData || roomData.length === 0) return [];

            let passengerIndex = 0;
            return roomData.map((room, roomIndex) => {
                const leadIndex = passengerIndex;
                const additionalGuests = [];

                // Add remaining adults as additional guests
                for (let i = 1; i < room.adults; i++) {
                    passengerIndex++;
                    additionalGuests.push({ type: 'adult' as const, index: passengerIndex });
                }

                // Add all children as additional guests
                for (let i = 0; i < room.children; i++) {
                    passengerIndex++;
                    additionalGuests.push({ type: 'child' as const, index: passengerIndex });
                }

                passengerIndex++; // Move to next lead passenger index

                return {
                    roomNumber: roomIndex + 1,
                    leadPassenger: { type: 'adult' as const, index: leadIndex },
                    additionalGuests,
                    adults: room.adults,
                    children: room.children,
                };
            });
        }, [roomData]);

        const totalGuests = useMemo(() => {
            if (!roomData) return 0;
            return roomData.reduce((sum, room) => sum + room.adults + room.children, 0);
        }, [roomData]);

        const adultsCount = useMemo(() => {
            if (!roomData) return 0;
            return roomData.reduce((sum, room) => sum + room.adults, 0);
        }, [roomData]);

        // Build the dynamic schema
        const passengerSchema = z.object({
            Title: z.string().min(1, "Title is required"),
            FirstName: z.string().min(1, "First Name is required").max(50),
            MiddleName: z.string(),

            LastName: z.string().optional(), // optional by default
            Age: z.string().min(1, "Age is required"),

            Email: z.string().optional(),
            Phoneno: z.string().optional(),

            PAN: validationInfo.PanMandatory
                ? z.string().min(10, "PAN is required")
                : z.string().optional(),

            PassportNo: validationInfo.PassportMandatory
                ? z.string().min(1, "Passport No is required")
                : z.string().optional(),

            PassportIssueDate: validationInfo.PassportMandatory
                ? z.string().min(1, "Issue Date is required")
                : z.string().optional(),

            PassportExpiryDate: validationInfo.PassportMandatory
                ? z.string().min(1, "Expiry Date is required")
                : z.string().optional(),
        });

        const schema = z.object({
            passengers: z.array(passengerSchema).length(totalGuests),
        }).superRefine((data, ctx) => {
            data.passengers.forEach((p, index) => {

                // 🔥 Only Lead Passenger (index 0)
                if (index === 0) {

                    // Last Name required
                    if (!p.LastName || p.LastName.trim() === "") {
                        ctx.addIssue({
                            path: ["passengers", index, "LastName"],
                            code: z.ZodIssueCode.custom,
                            message: "Last Name is required",
                        });
                    }

                    // Email required + valid
                    if (!p.Email || !z.string().email().safeParse(p.Email).success) {
                        ctx.addIssue({
                            path: ["passengers", index, "Email"],
                            code: z.ZodIssueCode.custom,
                            message: "Valid email is required",
                        });
                    }

                    // Phone required
                    if (!p.Phoneno || p.Phoneno.length < 10) {
                        ctx.addIssue({
                            path: ["passengers", index, "Phoneno"],
                            code: z.ZodIssueCode.custom,
                            message: "Phone number is required",
                        });
                    }
                }
            });
        });
        type FormValues = z.infer<typeof schema>;

        // Initialize defaults for all guests
        const defaultValues = {
            passengers: Array.from({ length: totalGuests }).map((_, index) => ({
                Title: "Mr",
                FirstName: "",
                MiddleName: "",
                LastName: "",
                Age: index < adultsCount ? "30" : "10",
                Email: index === 0 ? "guest@example.com" : "",
                Phoneno: index === 0 ? "+919876543210" : "",
                PAN: "",
                PassportNo: "",
                PassportIssueDate: "",
                PassportExpiryDate: "",
            })),
        };

        const {
            register,
            control,
            handleSubmit,
            formState: { errors },
        } = useForm<FormValues>({
            resolver: zodResolver(schema),
            defaultValues,
        });



        const submitHandler = (data: FormValues) => {

            // ✅ Lead passenger indexes
            const leadIndexes = roomsData.map(room => room.leadPassenger.index);

            // ✅ Create passengerType map (index -> type)
            const passengerTypeMap: Record<number, "adult" | "child"> = {};

            roomsData.forEach(room => {
                // Lead passenger = adult
                passengerTypeMap[room.leadPassenger.index] = "adult";

                // Additional guests
                room.additionalGuests.forEach(g => {
                    passengerTypeMap[g.index] = g.type;
                });
            });

            const formattedPassengers: HotelPassenger[] = data.passengers.map((p, idx) => {

                const isLeadPassenger = leadIndexes.includes(idx);

                // 🔥 Correct type from map
                const type = passengerTypeMap[idx];

                const passenger = {
                    ...p,
                    Title: p.Title,
                    Age: Number(p.Age) || 30,

                    // ✅ PaxType from type
                    PaxType: type === "child" ? 2 : 1,

                    // ✅ Only lead passenger
                    ...(isLeadPassenger && {
                        LeadPassenger: true,
                    }),
                };

                return removeEmptyValues(passenger) as HotelPassenger;
            });

            onSubmit(formattedPassengers);

        };
        useMemo(() => {
            if (triggerSubmit) {
                handleSubmit(submitHandler)();
            }
        }, [triggerSubmit, handleSubmit]);


        // Helper components for labels
        const RequiredLabel = ({ text }: { text: string }) => (
            <>
                <span className="text-gray-900 text-base font-normal font-['Inter'] leading-5">{text}</span>
                <span className="text-red-600 text-base font-normal font-['Inter'] leading-5">*</span>
            </>
        );

        const OptionalLabel = ({ text }: { text: string }) => (
            <span className="text-gray-900 text-base font-normal font-['Inter'] leading-5">{text}</span>
        );

        return (
            <div className="w-full bg-neutral-50 rounded-xl shadow-[0px_5px_15px_5px_rgba(0,0,0,0.10)] overflow-hidden">
                <div className="px-5 pt-6 pb-4">
                    <h2 className="text-black text-xl font-semibold font-['Inter']">Guest Information</h2>
                </div>

                <div className="w-full h-px bg-black/10" />

                <form onSubmit={handleSubmit(submitHandler)} className="p-5">
                    <div className="flex flex-col justify-start items-start gap-8">
                        {roomsData.map((room) => {
                            const leadIndex = room.leadPassenger.index;

                            return (
                                <div key={room.roomNumber} className="w-full flex flex-col justify-start items-start gap-6">
                                    {/* Room Header */}
                                    <div className="self-stretch flex flex-col justify-start items-start gap-3.5">
                                        <div className="self-stretch justify-start text-black text-lg font-semibold font-['Inter']">
                                            For Room {room.roomNumber}
                                        </div>
                                    </div>

                                    {/* Lead Passenger Section */}
                                    <div className="w-full flex flex-col justify-start items-start gap-3.5">
                                        <div className="self-stretch justify-start text-black text-base font-semibold font-['Inter']">
                                            Lead Passenger
                                        </div>

                                        {/* Title, First Name & Middle Name */}
                                        <div className="self-stretch grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                                            <div className="flex flex-row items-center gap-2.5">
                                                <div className="">
                                                    <Controller
                                                        name={`passengers.${leadIndex}.Title`}
                                                        control={control}
                                                        render={({ field, fieldState }) => {
                                                            const titleOptions: SelectionOption[] = [
                                                                { label: "Mr", value: "Mr" },
                                                                { label: "Mrs", value: "Mrs" },
                                                                { label: "Miss", value: "Miss" },
                                                                { label: "Ms", value: "Ms" },
                                                            ];
                                                            return (
                                                                <Selection
                                                                    label="Title"
                                                                    labelClassName="text-gray-900 text-base font-normal font-['Inter'] leading-5 mb-2"
                                                                    placeholder="Select Title"
                                                                    options={titleOptions}
                                                                    value={titleOptions.find(opt => opt.value === field.value) || null}
                                                                    onChange={(option) => field.onChange(option ? (option as SelectionOption).value : "")}
                                                                    error={fieldState.error?.message}
                                                                    required
                                                                    isClearable={false}
                                                                    customStyles={defaultStyles}
                                                                />
                                                            );
                                                        }}
                                                    />
                                                </div>
                                                <div className="w-full">
                                                    <InputField
                                                        label="First Name"
                                                        labelClassName="text-gray-900 text-base font-normal font-['Inter'] leading-5 mb-2"
                                                        placeholder="Enter your First Name"
                                                        error={errors.passengers?.[leadIndex]?.FirstName?.message}
                                                        errorClassName="text-red-600 text-xs"
                                                        required
                                                        {...register(`passengers.${leadIndex}.FirstName`)}
                                                    />
                                                </div>
                                            </div>
                                            <div>
                                                <InputField
                                                    label="Middle Name"
                                                    labelClassName="text-gray-900 text-base font-normal font-['Inter'] leading-5 mb-2"
                                                    placeholder="Enter your Middle Name"
                                                    {...register(`passengers.${leadIndex}.MiddleName`)}
                                                />
                                            </div>
                                        </div>

                                        {/* Last Name & Age */}
                                        <div className="self-stretch grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                                            <div>
                                                <InputField
                                                    label="Last Name"
                                                    labelClassName="text-gray-900 text-base font-normal font-['Inter'] leading-5 mb-2"
                                                    placeholder="Enter your Last Name"
                                                    error={errors.passengers?.[leadIndex]?.LastName?.message}
                                                    errorClassName="text-red-600 text-xs"
                                                    required
                                                    {...register(`passengers.${leadIndex}.LastName`)}
                                                />
                                            </div>
                                            <div>
                                                <InputField
                                                    label="Age"
                                                    labelClassName="text-gray-900 text-base font-normal font-['Inter'] leading-5 mb-2"
                                                    type="number"
                                                    placeholder="Enter your Age"
                                                    error={errors.passengers?.[leadIndex]?.Age?.message}
                                                    errorClassName="text-red-600 text-xs"
                                                    required
                                                    {...register(`passengers.${leadIndex}.Age`)}
                                                />
                                            </div>
                                        </div>

                                        {/* Email & Phone */}
                                        <div className="self-stretch grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                                            <div>
                                                <InputField
                                                    label="Email Address"
                                                    labelClassName="text-gray-900 text-base font-normal font-['Inter'] leading-5 mb-2"
                                                    type="email"
                                                    placeholder="Enter your Email Address"
                                                    error={errors.passengers?.[leadIndex]?.Email?.message}
                                                    errorClassName="text-red-600 text-xs"
                                                    required
                                                    {...register(`passengers.${leadIndex}.Email`)}
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-gray-900 text-base font-normal font-['Inter'] leading-5 mb-2">
                                                    <RequiredLabel text="Phone Number" />
                                                </label>
                                                <Controller
                                                    name={`passengers.${leadIndex}.Phoneno`}
                                                    control={control}
                                                    render={({ field }) => (
                                                        <PhoneNumberField
                                                            label=""
                                                            value={field.value}
                                                            onChange={field.onChange}
                                                            error={errors.passengers?.[leadIndex]?.Phoneno?.message}
                                                            country="in"
                                                        />
                                                    )}
                                                />
                                            </div>
                                        </div>

                                        {/* PAN & Passport */}
                                        {(validationInfo.PanMandatory || validationInfo.PassportMandatory) && (
                                            <div className="self-stretch grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                                                {validationInfo.PanMandatory && (
                                                    <div>
                                                        <InputField
                                                            label="Pan Card"
                                                            labelClassName="text-gray-900 text-base font-normal font-['Inter'] leading-5 mb-2"
                                                            placeholder="Enter your Pan Card"
                                                            error={errors.passengers?.[leadIndex]?.PAN?.message}
                                                            errorClassName="text-red-600 text-xs"
                                                            required
                                                            {...register(`passengers.${leadIndex}.PAN`)}
                                                        />
                                                    </div>
                                                )}
                                                {validationInfo.PassportMandatory && (
                                                    <div>
                                                        <InputField
                                                            label="Passport Number"
                                                            labelClassName="text-gray-900 text-base font-normal font-['Inter'] leading-5 mb-2"
                                                            placeholder="Enter your Passport Number"
                                                            error={errors.passengers?.[leadIndex]?.PassportNo?.message}
                                                            errorClassName="text-red-600 text-xs"
                                                            required
                                                            {...register(`passengers.${leadIndex}.PassportNo`)}
                                                        />
                                                    </div>
                                                )}
                                            </div>
                                        )}

                                        {/* Passport Dates */}
                                        {validationInfo.PassportMandatory && (
                                            <div className="self-stretch grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                                                <div>
                                                    <InputField
                                                        label="Passport Issue Date"
                                                        labelClassName="text-gray-900 text-base font-normal font-['Inter'] leading-5 mb-2"
                                                        type="date"
                                                        placeholder="Select issue date"
                                                        error={errors.passengers?.[leadIndex]?.PassportIssueDate?.message}
                                                        errorClassName="text-red-600 text-xs"
                                                        required
                                                        {...register(`passengers.${leadIndex}.PassportIssueDate`)}
                                                    />
                                                </div>
                                                <div>
                                                    <InputField
                                                        label="Passport Expiry Date"
                                                        labelClassName="text-gray-900 text-base font-normal font-['Inter'] leading-5 mb-2"
                                                        type="date"
                                                        placeholder="Select expiry date"
                                                        error={errors.passengers?.[leadIndex]?.PassportExpiryDate?.message}
                                                        errorClassName="text-red-600 text-xs"
                                                        required
                                                        {...register(`passengers.${leadIndex}.PassportExpiryDate`)}
                                                    />
                                                </div>
                                            </div>
                                        )}
                                    </div>

                                    {/* Additional Guests Section */}
                                    {room.additionalGuests.length > 0 && (
                                        <div className="w-full flex flex-col justify-start items-start gap-3.5 mt-4 pt-6 border-t border-gray-200">
                                            <div className="self-stretch justify-start text-black text-lg font-semibold font-['Inter']">
                                                Additional Guest Details
                                            </div>

                                            {room.additionalGuests.map((guest, guestIdx) => {
                                                const guestIndex = guest.index;

                                                // Calculate display label: Adult 2, Adult 3, Child 1, etc.
                                                let displayLabel: string;
                                                if (guest.type === 'adult') {
                                                    const adultSequence = guestIdx + 2; // Adult 2, 3, 4... (since Adult 1 is lead)
                                                    displayLabel = `Adult ${adultSequence}`;
                                                } else {
                                                    // Count children up to current index
                                                    const childNumber = room.additionalGuests
                                                        .slice(0, guestIdx + 1)
                                                        .filter(g => g.type === 'child').length;
                                                    displayLabel = `Child ${childNumber}`;
                                                }

                                                return (
                                                    <div key={guestIdx} className="w-full flex flex-col justify-start items-start gap-3.5">
                                                        <div className="self-stretch text-[#000000] font-semibold text-lg">
                                                            {displayLabel}
                                                        </div>

                                                        {/* Title, First Name & Age */}
                                                        <div className="self-stretch grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                                                            <div className="flex flex-row items-center gap-2.5">
                                                                <div className="">
                                                                    <Controller
                                                                        name={`passengers.${guestIndex}.Title`}
                                                                        control={control}
                                                                        render={({ field, fieldState }) => {
                                                                            const titleOptions: SelectionOption[] = [
                                                                                { label: "Mr", value: "Mr" },
                                                                                { label: "Mrs", value: "Mrs" },
                                                                                { label: "Miss", value: "Miss" },
                                                                                { label: "Ms", value: "Ms" },
                                                                            ];
                                                                            return (
                                                                                <Selection
                                                                                    label="Title"
                                                                                    labelClassName="text-gray-900 text-base font-normal font-['Inter'] leading-5 mb-2"
                                                                                    placeholder="Select Title"
                                                                                    options={titleOptions}
                                                                                    value={titleOptions.find(opt => opt.value === field.value) || null}
                                                                                    onChange={(option) => field.onChange(option ? (option as SelectionOption).value : "")}
                                                                                    error={fieldState.error?.message}
                                                                                    required
                                                                                    isClearable={false}
                                                                                    customStyles={defaultStyles}
                                                                                />
                                                                            );
                                                                        }}
                                                                    />
                                                                </div>
                                                                <div className="w-full">
                                                                    <InputField
                                                                        label="First Name"
                                                                        labelClassName="text-gray-900 text-base font-normal font-['Inter'] leading-5 mb-2"
                                                                        placeholder="Enter First Name"
                                                                        error={errors.passengers?.[guestIndex]?.FirstName?.message}
                                                                        errorClassName="text-red-600 text-xs"
                                                                        required
                                                                        {...register(`passengers.${guestIndex}.FirstName`)}
                                                                    />
                                                                </div>
                                                            </div>

                                                            <div className="">
                                                                <InputField
                                                                    label="Age"
                                                                    labelClassName="text-gray-900 text-base font-normal font-['Inter'] leading-5 mb-2"
                                                                    type="number"
                                                                    placeholder="Enter Age"
                                                                    error={errors.passengers?.[guestIndex]?.Age?.message}
                                                                    errorClassName="text-red-600 text-xs"
                                                                    required
                                                                    {...register(`passengers.${guestIndex}.Age`)}
                                                                />
                                                            </div>
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </form>
            </div>
        );
    }
);

export default GuestInformationForm;