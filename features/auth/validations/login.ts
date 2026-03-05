import { z } from "zod";

export const loginSchema = z.object({
    phone: z.string().min(1, "Phone number is required")
});

export type LoginFormValues = z.infer<typeof loginSchema>;
