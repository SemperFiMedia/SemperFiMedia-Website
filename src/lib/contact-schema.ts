import { z } from 'zod';

export const contactSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  phone: z.string().max(30).optional().or(z.literal('')),
  service: z.enum(['corporate', 'wedding', 'music-video', 'event', 'other']),
  eventDate: z.string().optional().or(z.literal('')),
  // '' is what the form posts when Budget is left on "Select…"; rejecting it lost the whole inquiry.
  budget: z.enum(['under-3k', '3k-5k', '5k-10k', '10k-plus', 'not-sure']).optional().or(z.literal('')),
  // Keep in step with the textarea's maxLength in contact-form.tsx, or a long inquiry is rejected.
  message: z.string().min(10).max(5000),
  event_id: z.string().optional(),
  city: z.string().max(100).optional().or(z.literal('')),
  // The page the form sits on (landing pages send it). Not visit tracking, so no consent needed.
  page: z.string().max(200).regex(/^\/[\w/-]*$/).optional().catch(undefined),
  // Anti-spam: honeypot field — bots fill every input, humans never see this one.
  website: z.string().max(200).optional().or(z.literal('')),
  // Anti-spam: client timestamp from form mount — submissions <3s after load are bots.
  loadedAt: z.coerce.number().optional(),
  // How the visitor found the site. A malformed or oversized value is dropped, never a 400.
  source: z
    .object({
      landingPage: z.string().max(200).optional(),
      referrer: z.string().max(200).optional(),
      utm: z.string().max(300).optional(),
    })
    .optional()
    .catch(undefined),
});

export type ContactPayload = z.infer<typeof contactSchema>;
