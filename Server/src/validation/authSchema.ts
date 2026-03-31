import { z } from "zod";

const stripHtml = (html: string) => html.replace(/<[^>]*>?/gm, '');

const authSchema = z.object({
    email: z.string().trim().nonempty("Email is Required").email({ message: "Please Provide a Valid Email Address" }).transform((val) => stripHtml(val)),
    password: z.string().nonempty("Email is Required").min(8, "Password must be at least 8 Characters long").transform((val) => stripHtml(val)),
});

module.exports = authSchema;

type loginInput = z.infer<typeof authSchema>;

export type { loginInput };
