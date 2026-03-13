"use client";

import { useForm, useFieldArray, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { PreBookValidationInfo } from "@/features/booking/types/prebook.types";
import { HotelPassenger } from "@/features/booking/types/booking.types";
import { removeEmptyValues } from "@/lib/helpers";
import Button from "@/components/ui/Button";
import InputField from "@/components/form/InputField";
import PhoneNumberField from "@/components/form/PhoneNumberField";
import Selection, { SelectionOption } from "@/components/form/Selection";

interface GuestInformationFormProps {
  validationInfo: PreBookValidationInfo;
  adultsCount: number;
  childrenCount: number;
  onSubmit: (passengers: HotelPassenger[]) => void;
  isLoading: boolean;
}

export default function GuestInformationForm({
  validationInfo,
  adultsCount,
  childrenCount,
  onSubmit,
  isLoading,
}: GuestInformationFormProps) {
  const totalGuests = adultsCount + childrenCount;

  // Build the dynamic schema
  const passengerSchema = z.object({
    Title: z.string().min(1, "Title is required"),
    FirstName: z.string().min(1, "First Name is required").max(50),
    MiddleName: z.string(),
    LastName: z.string().min(1, "Last Name is required").max(50),
    Age: z.string().min(1, "Age is required"),
    Email: z.string().email("Invalid email address"),
    Phoneno: z.string().min(10, "Phone number is required"),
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

  const { fields } = useFieldArray({
    control,
    name: "passengers",
  });

  const submitHandler = (data: FormValues) => {
    const formattedPassengers: HotelPassenger[] = data.passengers.map((p, idx) => {
      const passenger = {
        ...p,
        Age: Number(p.Age) || 30, // Convert string age to number here
        PaxType: idx < adultsCount ? 1 : 2, // 1 = Adult, 2 = Child
        LeadPassenger: idx === 0,
      };
      return removeEmptyValues(passenger) as HotelPassenger;
    });
    onSubmit(formattedPassengers);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden mt-6">
      <div className="p-5 sm:p-6 border-b border-gray-100 bg-gray-50/50">
        <h2 className="text-xl font-bold text-gray-900">Guest Information</h2>
        <p className="text-sm text-gray-500 mt-1">Please fill out details for all guests.</p>
      </div>

      <form onSubmit={handleSubmit(submitHandler)} className="p-5 sm:p-6 space-y-8">
        {fields.map((field, index) => {
          const isAdult = index < adultsCount;
          const guestTitle = isAdult ? `Adult ${index + 1}` : `Child ${index - adultsCount + 1}`;

          return (
            <div key={field.id} className="pb-6 border-b border-gray-100 last:border-0 last:pb-0">
              <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-gray-900 text-white text-xs flex items-center justify-center">
                  {index + 1}
                </span>
                {guestTitle} {index === 0 && <span className="text-xs bg-green-100 text-green-700 font-medium px-2 py-0.5 rounded ml-2">Lead Guest</span>}
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Controller
                  name={`passengers.${index}.Title` as const}
                  control={control}
                  render={({ field }) => (
                    <Selection
                      label="Title"
                      options={[
                        { value: "Mr", label: "Mr" },
                        { value: "Mrs", label: "Mrs" },
                        { value: "Ms", label: "Ms" },
                        { value: "Mstr", label: "Master" },
                      ]}
                      value={{ value: field.value, label: field.value }}
                      onChange={(selected) => field.onChange((selected as SelectionOption)?.value || "")}
                      isClearable={false}
                    />
                  )}
                />
                <InputField
                  label="First Name"
                  required
                  {...register(`passengers.${index}.FirstName`)}
                  error={errors.passengers?.[index]?.FirstName?.message}
                />
                <InputField
                  label="Last Name"
                  required
                  {...register(`passengers.${index}.LastName`)}
                  error={errors.passengers?.[index]?.LastName?.message}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                <InputField
                  label="Age"
                  type="number"
                  required
                  {...register(`passengers.${index}.Age`)}
                  error={errors.passengers?.[index]?.Age?.message}
                />
                <InputField
                  label="Email"
                  type="email"
                  required
                  {...register(`passengers.${index}.Email`)}
                  error={errors.passengers?.[index]?.Email?.message}
                />
                <Controller
                  name={`passengers.${index}.Phoneno` as const}
                  control={control}
                  render={({ field }) => (
                    <PhoneNumberField
                      label="Phone"
                      required
                      value={field.value}
                      onChange={field.onChange}
                      error={errors.passengers?.[index]?.Phoneno?.message}
                    />
                  )}
                />
              </div>

              {/* Dynamic Validation Fields */}
              {(validationInfo.PanMandatory || validationInfo.PassportMandatory) && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4 p-4 bg-yellow-50/50 rounded-lg border border-yellow-100">
                  {validationInfo.PanMandatory && (
                    <InputField
                      className="md:col-span-3 lg:col-span-1"
                      label="PAN Number"
                      placeholder="ABCDE1234F"
                      required
                      {...register(`passengers.${index}.PAN`)}
                      error={errors.passengers?.[index]?.PAN?.message}
                    />
                  )}

                  {validationInfo.PassportMandatory && (
                    <>
                      <InputField
                        label="Passport Number"
                        required
                        {...register(`passengers.${index}.PassportNo`)}
                        error={errors.passengers?.[index]?.PassportNo?.message}
                      />
                      <InputField
                        label="Passport Issue Date"
                        type="date"
                        required
                        {...register(`passengers.${index}.PassportIssueDate`)}
                        error={errors.passengers?.[index]?.PassportIssueDate?.message}
                      />
                      <InputField
                        label="Passport Expiry Date"
                        type="date"
                        required
                        {...register(`passengers.${index}.PassportExpiryDate`)}
                        error={errors.passengers?.[index]?.PassportExpiryDate?.message}
                      />
                    </>
                  )}
                </div>
              )}
            </div>
          );
        })}

        <div className="pt-4 border-t border-gray-100 flex justify-end">
          <Button type="submit" size="lg" disabled={isLoading} className="w-full sm:w-auto px-6 py-3">
            {isLoading ? "Processing..." : "Proceed to Payment"}
          </Button>
        </div>
      </form>
    </div>
  );
}
