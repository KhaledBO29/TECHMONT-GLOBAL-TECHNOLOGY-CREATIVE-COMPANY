import { Resend } from 'resend';
import { z } from 'zod';

const schema = z
  .object({
    name: z.string().trim().min(2).max(100),
    email: z.email().max(254),
    message: z.string().trim().min(10).max(4000),
    website: z.string().max(0).optional(),
  })
  .strict();
const attempts = new Map<string, { count: number; until: number }>();

export async function sendContact(
  input: unknown,
  ip: string,
): Promise<{ status: number; message: string }> {
  const now = Date.now();
  const bucket = attempts.get(ip);
  if (bucket && bucket.until > now && bucket.count >= 5)
    return { status: 429, message: 'Too many requests' };
  attempts.set(
    ip,
    bucket && bucket.until > now
      ? { count: bucket.count + 1, until: bucket.until }
      : { count: 1, until: now + 60_000 },
  );
  const parsed = schema.safeParse(input);
  if (!parsed.success) return { status: 400, message: 'Invalid message' };
  const key = process.env['RESEND_API_KEY'];
  const to = process.env['CONTACT_TO_EMAIL'];
  const from = process.env['CONTACT_FROM_EMAIL'];
  if (!key || !to || !from) return { status: 503, message: 'Contact service unavailable' };
  const resend = new Resend(key);
  const { error } = await resend.emails.send({
    from,
    to,
    subject: `TECHMONT inquiry from ${parsed.data.name}`,
    text: `Name: ${parsed.data.name}\nEmail: ${parsed.data.email}\n\n${parsed.data.message}`,
    replyTo: parsed.data.email,
  });
  return error
    ? { status: 502, message: 'Delivery failed' }
    : { status: 200, message: 'Message sent' };
}
