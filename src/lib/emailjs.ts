/**
 * Sends a website enquiry by email through EmailJS (https://www.emailjs.com).
 * Uses EmailJS's REST API directly, so no extra npm package is needed.
 *
 * Needs these in .env.local (and in Vercel's environment variables):
 *   NEXT_PUBLIC_EMAILJS_SERVICE_ID
 *   NEXT_PUBLIC_EMAILJS_TEMPLATE_ID
 *   NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
 * The public key is meant to be public; protect the account with
 * EmailJS's "Allowed origins" setting (unisonic.lk, localhost).
 */

const EMAILJS_ENDPOINT = "https://api.emailjs.com/api/v1.0/email/send";

export type EnquiryParams = {
  name: string;
  email: string;
  phone: string;
  interest: string;
  message: string;
  page: string;
};

export function isEmailConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID &&
      process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID &&
      process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
  );
}

export async function sendEnquiry(params: EnquiryParams): Promise<void> {
  if (!isEmailConfigured()) {
    throw new Error("EmailJS is not configured (missing NEXT_PUBLIC_EMAILJS_* values).");
  }

  const response = await fetch(EMAILJS_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      service_id: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
      template_id: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
      user_id: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY,
      template_params: {
        from_name: params.name.trim(),
        reply_to: params.email.trim(),
        phone: params.phone || "Not given",
        interest: params.interest || "Not selected",
        message: params.message.trim(),
        page: params.page,
      },
    }),
  });

  if (!response.ok) {
    const detail = await response.text().catch(() => "");
    throw new Error(`EmailJS error ${response.status}: ${detail}`);
  }
}
