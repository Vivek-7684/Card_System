import { z } from 'zod';

const stripHtml = (v: string) => v.replace(/<[^>]*>?/gm, '');

export const loginSchema = z.object({
    email:    z.string().trim().min(1, 'Email is required').email('Invalid email address').transform(stripHtml),
    password: z.string().min(1, 'Password is required').min(8, 'Password must be at least 8 characters').transform(stripHtml),
});

export const registerSchema = z.object({
    name:     z.string().trim().min(1, 'Name is required').transform(stripHtml),
    email:    z.string().trim().min(1, 'Email is required').email('Invalid email address').transform(stripHtml),
    password: z.string().min(8, 'Password must be at least 8 characters').transform(stripHtml),
});

export type LoginInput    = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;