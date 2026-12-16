/**
 * Unisonic contact details and social links, in one place.
 * Used by the floating social bar, the navbar call button and the contact page.
 */

export const SITE_URL = "https://unisonic.lk";

// THE main Unisonic number, used for calls AND WhatsApp on every page.
// To change it, edit only this line (international format: +94 then 9 digits).
export const PHONE_E164 = "+94744134909";

const phoneDigits = PHONE_E164.replace(/\D/g, "");

// Shown on the site as "+94 744 134 909"
export const PHONE_DISPLAY = `+${phoneDigits.slice(0, 2)} ${phoneDigits.slice(2, 5)} ${phoneDigits.slice(5, 8)} ${phoneDigits.slice(8)}`;
export const PHONE_TEL = `tel:${PHONE_E164}`;

// WhatsApp number in international format, digits only (no +, spaces or dashes).
export const WHATSAPP_NUMBER = phoneDigits;

export const FACEBOOK_URL = "https://www.facebook.com/unisonicsolutions";
export const TIKTOK_URL = "https://www.tiktok.com/@unisonic.furniture";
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

// Official office landline: Piliyandala office and workshop (customers can visit and buy there too).
// For official contact details only (footer, contact, about, privacy policy and
// Google's business data). Not for WhatsApp, ads or the site's chat and call buttons,
// which all use the mobile above.
export const LANDLINE_E164 = "+94112052031";
export const LANDLINE_DISPLAY = "011 205 2031";
export const LANDLINE_TEL = `tel:${LANDLINE_E164}`;

// Kandana: the main showroom
export const KANDANA_PHONE_DISPLAY = "076 602 4927";
export const KANDANA_PHONE_TEL = "tel:+94766024927";

// Opening hours, shown on the contact, about, FAQ and "near me" pages
export const OPENING_HOURS = {
  kandana: {
    label: "Kandana showroom",
    rows: [
      { day: "Monday – Saturday", hours: "8:30 am – 8:00 pm" },
      { day: "Sunday", hours: "8:30 am – 5:00 pm" },
      { day: "Poya days", hours: "Closed" },
    ],
    short: "Mon–Sat 8:30am–8pm · Sun 8:30am–5pm · closed on Poya days",
  },
  piliyandala: {
    label: "Piliyandala office",
    rows: [
      { day: "Monday – Friday", hours: "8:30 am – 5:30 pm" },
      { day: "Saturday & Sunday", hours: "Closed" },
    ],
    short: "Mon–Fri 8:30am–5:30pm",
  },
} as const;

// When calls and WhatsApp on the main number are answered
export const PHONE_HOURS = "Mon–Fri 8:30am–5:30pm";

// How soon an ordered piece is ready, shown on every product page (all products)
export const READY_IN = "Ready in 5–7 working days";

// Public enquiry email. Switch to a @unisonic.lk address once company email is set up
// (search the code for this address to update every page).
export const ENQUIRY_EMAIL = "unisonic.enquiries@gmail.com";
