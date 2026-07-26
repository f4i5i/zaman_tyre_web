import { z } from 'zod'

// Accepts local (03XX XXXXXXX) and international (+92 3XX XXXXXXX) Pakistani
// mobile formats, with optional spaces or dashes.
const pkPhone = /^(?:\+?92[\s-]?3\d{2}|03\d{2})[\s-]?\d{7}$/

export const quoteSchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your name'),
  phone: z
    .string()
    .trim()
    .regex(pkPhone, 'Enter a valid Pakistani mobile number, e.g. 0300 5888776'),
  email: z.union([z.literal(''), z.string().trim().email('Enter a valid email')]).optional(),
  service: z.string().trim().min(1, 'Please choose a service'),
  message: z.string().trim().min(5, 'Tell us a little about what you need'),
  // Honeypot: humans never see or fill this field
  website: z.string().max(0).optional(),
})

export type QuoteInput = z.infer<typeof quoteSchema>
