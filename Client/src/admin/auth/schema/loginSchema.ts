import { z } from "zod";

const stripHtml = (html: string) => html.replace(/<[^>]*>?/gm, '');

export const loginSchema = z.object({
    email: z
        .string()
        .trim().
        nonempty("Email is Required")
        .email({ message: "Please Provide a Valid Email Address" })
        .transform((val) => stripHtml(val)),
    password: z
        .string()
        .nonempty("Password is Required")
        .min(8, "Password must be at least 8 Characters long")
        .transform((val) => stripHtml(val)),
})

export type loginType = z.infer<typeof loginSchema>

