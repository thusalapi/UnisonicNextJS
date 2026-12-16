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
  /** Optional numbered steps shown under the answer (and added to it for Google) */
  steps?: string[];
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
          "Yes, that's what we do best. Wardrobes, pantry cupboards, office furniture and under-staircase units are all made to fit your space exactly. Send us your measurements, or we'll come and take them for you, free of charge.",
        link: { label: "See our custom-made work", href: "/products/custom-made" },
      },
      {
        question: "Do you offer design consultations?",
        answer:
          "Yes, and your first consultation at our Piliyandala showroom is free. Our design team turns your ideas into a clear plan, and you'll see the design drawings and approve them before we start building.",
        link: { label: "How our design service works", href: "/services" },
      },
      {
        question: "Do you charge for a home or site visit?",
        answer:
          "No. We'll visit your home or site and take the measurements free of charge.",
      },
      {
        question: "How do I place an order?",
        answer: "It's simple:",
        steps: [
          "Choose a piece on our website or at our showroom, or tell us what you'd like made.",
          `Message us on WhatsApp, call ${PHONE_DISPLAY} or send the enquiry form. The "Enquire on WhatsApp" button on each product page tells us exactly which piece you mean.`,
          "We confirm the price. For made-to-measure pieces, we visit free of charge to measure and send you a quote.",
          "Pay a 70% advance to confirm your order.",
          "Your order is ready in 5–7 working days.",
          "We deliver and install it, free within about 25 km, and you pay the remaining 30% on delivery.",
        ],
        link: { label: "Contact us", href: "/contact" },
      },
    ],
  },
  {
    title: "Prices & payment",
    items: [
      {
        question: "Why do some products say \u201cPrice on request\u201d?",
        answer:
          "Those pieces, such as pantry cupboards, under-staircase units and fitted wardrobes, are built to suit each space, so the price depends on the size, layout and finish you choose. Tell us what you need and we'll send you a quote.",
      },
      {
        question: "Do I need to pay an advance?",
        answer:
          "Yes. A 70% advance confirms your order, and you pay the remaining 30% when we deliver.",
      },
      {
        question: "How can I pay?",
        answer:
          "By bank transfer or in cash. We'll send you our bank details when you place your order.",
      },
    ],
  },
  {
    title: "Delivery & installation",
    items: [
      {
        question: "Is delivery free?",
        answer:
          "Yes, within about 25 km of our Kandana showroom or our Piliyandala workshop. Further away? We can still arrange delivery; just ask and we'll confirm the details for your order.",
      },
      {
        question: "How long will my order take?",
        answer:
          "Your order is ready in 5–7 working days. We then agree a delivery date and time that suits you.",
      },
      {
        question: "Do you install the furniture too?",
        answer:
          "Yes. Our own team delivers, assembles and positions every piece, and we don't leave until everything sits exactly right.",
      },
    ],
  },
  {
    title: "Quality & warranty",
    items: [
      {
        question: "Where is your furniture made?",
        answer:
          "In our own workshop in Piliyandala, where we've been building furniture since 1995. Every piece is made by our team, not imported and relabelled.",
        link: { label: "About Unisonic", href: "/about" },
      },
      {
        question: "What materials do you use?",
        answer:
          "Eco boards, high-pressure laminates, and powder-coated aluminium and steel frames, chosen for strength and a long life.",
      },
      {
        question: "Is there a warranty?",
        answer:
          "Yes. Our furniture has a 2-year warranty, and mirrors have a 1-year warranty. The warranty doesn't cover damage caused by water or chemicals.",
      },
    ],
  },
  {
    title: "Visiting us",
    items: [
      {
        question: "Where are you, and when are you open?",
        answer:
          "Our main showroom is at 314, Colombo Road, Kandana, open Monday to Saturday 8:30am to 8pm and Sunday 8:30am to 5pm (closed on Poya days). You can also visit and buy at our office and workshop, 173A, Siddamulla, Piliyandala, open Monday to Friday 8:30am to 5:30pm.",
        link: { label: "Directions and contact details", href: "/contact" },
      },
      {
        question: "Can I come and see the furniture in person?",
        answer:
          "Of course. Drop in during opening hours to see the pieces and finishes up close and talk to our team. If you'd like a design consultation, call ahead so the right person is there to meet you.",
      },
    ],
  },
];
