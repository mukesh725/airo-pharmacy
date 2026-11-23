import { z } from 'zod';

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  NEXT_PUBLIC_SITE_URL: z.string().url().default('http://localhost:3000'),
  NEXT_PUBLIC_PHARMACY_NAME: z.string().min(1).default('AIRO Pharmacy'),
  NEXT_PUBLIC_PHARMACY_PHONE: z.string().min(1).default('(843) 640-3036'),
  NEXT_PUBLIC_PHARMACY_EMAIL: z.string().email().default('airopharmacy@airopharma.com'),
  NEXT_PUBLIC_PHARMACY_ADDRESS: z
    .string()
    .min(1)
    .default('1027 Physicians Dr, Suite 215, Charleston, SC 29414'),
});

export const env = envSchema.parse({
  NODE_ENV: process.env.NODE_ENV,
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
  NEXT_PUBLIC_PHARMACY_NAME: process.env.NEXT_PUBLIC_PHARMACY_NAME,
  NEXT_PUBLIC_PHARMACY_PHONE: process.env.NEXT_PUBLIC_PHARMACY_PHONE,
  NEXT_PUBLIC_PHARMACY_EMAIL: process.env.NEXT_PUBLIC_PHARMACY_EMAIL,
  NEXT_PUBLIC_PHARMACY_ADDRESS: process.env.NEXT_PUBLIC_PHARMACY_ADDRESS,
});

export type Env = z.infer<typeof envSchema>;

