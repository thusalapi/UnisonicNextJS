import { PHONE_DISPLAY } from "@/lib/contact";

/**
 * Frequently asked questions for /faq.
 *
 * `pending: true` marks an answer the company has NOT confirmed yet (warranty, lead times,
 * payment, visit and delivery charges). The page shows a "we're finalising this" note
 * for those, and leaves them out of the structured data for Google. When the real
 * answer arrives, replace `answer` and delete `pending`.
 */
export interface FaqItem {
  question: string;
  answer: string;
  link?: { label: string; href: string };
  pending?: true;
}

export interface FaqGroup {
  title: string;
  items: FaqItem[];
}

export const PENDING_ANSWER = `We're finalising these details. Please call or WhatsApp us on ${PHONE_DISPLAY} and we'll confirm them for your order.`;

export const faqGroups: FaqGroup[] = [
  {
    title: "Ordering & design",
    items: [
      {
        question: "Can you make furniture to my exact measurements?",
        answer:
          "Yes. Most of what we build is made to measure, so wardrobes, pantry cupboards, office furniture and under-staircase units fit your space exactly. Share your measurements, or ask us to take them, and we'll design around them.",
        link: { label: "See our custom-made work", href: "/products/custom-made" },
      },
      {
        question: "Do you offer design consultations?",
        answer:
          "Yes. The first consultation at our Piliyandala showroom is free. Our design team will help turn your ideas into a clear brief, and you'll receive design drawings before manufacture begins.",
        link: { label: "How our design service works", href: "/services" },
      },
      {
        question: "Is there a charge for a home or site visit?",
        answer: PENDING_ANSWER,
        pending: true,
      },
      {
        question: "How do I get a quote or place an order?",
        answer: `Send us a message on WhatsApp, call ${PHONE_DISPLAY}, or use the enquiry form. Tell us what you need, and include measurements or photos of your space if you have them. Every product page also has an Enquire on WhatsApp button that sends us the exact item.`,
        link: { label: "Contact us", href: "/contact" },
      },
      {
        question: "Why do some products say \u201cPrice on request\u201d?",
        answer:
          "Those pieces are made to suit each space, such as pantry cupboards, under-staircase units and fitted wardrobes, so the price depends on your size, layout and finish. Contact us with your requirements and we'll give you a quote.",
      },
    ],
  },
  {
    title: "Delivery & installation",
    items: [
      {
        question: "Do you deliver and install the furniture?",
        answer:
          "Yes. We deliver, assemble and position every piece ourselves within the Colombo District. For other areas we can arrange delivery and installation on request; just ask when you enquire.",
      },
      {
        question: "Is delivery free?",
        answer: PENDING_ANSWER,
        pending: true,
      },
      {
        question: "How long does it take from order to delivery?",
        answer: PENDING_ANSWER,
        pending: true,
      },
    ],
  },
  {
    title: "Products & quality",
    items: [
      {
        question: "Where is your furniture made?",
        answer:
          "Every piece is made in our own workshop in Piliyandala, where we've been building furniture since 1995. Nothing is imported and relabelled.",
        link: { label: "About Unisonic", href: "/about" },
      },
      {
        question: "What materials do you use?",
        answer:
          "We use eco boards, high-pressure laminates, and powder-coated aluminium and steel frames, chosen for strength and long life.",
      },
      {
        question: "Do your products come with a warranty?",
        answer: PENDING_ANSWER,
        pending: true,
      },
    ],
  },
  {
    title: "Payment",
    items: [
      {
        question: "How can I pay, and is an advance needed?",
        answer: PENDING_ANSWER,
        pending: true,
      },
    ],
  },
  {
    title: "Showrooms",
    items: [
      {
        question: "Where are you, and when are you open?",
        answer:
          "Our Kandana showroom (314, Colombo Road, Kandana) is open Monday to Saturday 8:30am to 8pm and Sunday 8:30am to 5pm, and closed on Poya days. You can also visit and buy at our Piliyandala office and workshop (173A, Siddamulla, Piliyandala), open Monday to Friday 8:30am to 5:30pm.",
        link: { label: "Directions and contact details", href: "/contact" },
      },
      {
        question: "Can I visit to see the furniture in person?",
        answer:
          "Of course. Visit us during opening hours to see finishes and pieces up close and talk to our team. For a design consultation, it helps to call ahead so the right person is there.",
      },
    ],
  },
];
