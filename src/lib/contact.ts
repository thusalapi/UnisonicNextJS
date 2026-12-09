/**
 * Unisonic contact details and social links, in one place.
 * Used by the floating social bar, the navbar call button and the contact page.
 */

export const SITE_URL = "https://unisonic.lk";

export const PHONE_DISPLAY = "+94 777 878 663";
export const PHONE_TEL = "tel:+94777878663";

// WhatsApp number in international format, digits only (no +, spaces or dashes).
export const WHATSAPP_NUMBER = "94777878663";

export const FACEBOOK_URL = "https://www.facebook.com/unisonicsolutions";
export const LINKEDIN_URL =
  "https://www.linkedin.com/company/unisonic-interior-solution-pvt-limited";

/** WhatsApp chat link with any ready-made message. */
export function buildWhatsAppMessageUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/** WhatsApp chat link with a ready-made message that includes the page the visitor was on. */
export function buildWhatsAppUrl(pathname?: string | null): string {
  const page = `${SITE_URL}${pathname ?? ""}`;
  const message = `Hi Unisonic, I'd like to know more about your furniture. (${page})`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

// Public enquiry email. Switch to a @unisonic.lk address once company email is set up
// (search the code for this address to update every page).
export const ENQUIRY_EMAIL = "unisonic.enquiries@gmail.com";
