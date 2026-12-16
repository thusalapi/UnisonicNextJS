/**
 * What the phone WhatsApp chat card says on each page, and the message it opens
 * WhatsApp with. Edit the wording here; MobileContactBar only displays it.
 * Every WhatsApp message also gets a link to the page the visitor was on.
 */

import { SITE_URL, buildWhatsAppMessageUrl, buildWhatsAppUrl } from "./contact";
import { PROMOTION, isPromotionActive } from "./promotion";
import { COMBO_HREF, comboById, comboWhatsAppMessage, combos } from "./combos";

export type ChatChoice = { label: string; message: string };

export type ChatPrompt = {
  /** Bold first line of the card */
  title: string;
  /** Second line */
  text: string;
  /** Button under the message (pages without quick choices) */
  cta?: string;
  /** Message WhatsApp opens with (button or card tap) */
  message: string;
  /** Quick choices instead of one button (home page) */
  choices?: ChatChoice[];
  /** Show the full card after this long on the page (leave out: only on scroll or tap)… */
  delayMs?: number;
  /** …or once the visitor has scrolled this share of the page (0–1), whichever comes first */
  scrollShare: number;
  /** Instead of scrollShare: once they've scrolled this many screen heights (home: past the hero) */
  scrollScreens?: number;
  /** One-line greeting shown beside the button first; tapping it opens the full card */
  teaser?: string;
  teaserDelayMs?: number;
  /** Its own once-per-visit memory (the home greeting shows even after other pages' cards) */
  seenKey?: string;
};

const DEFAULTS = { delayMs: 6000, scrollShare: 0.25 };

const ROOM_PROMPTS: Record<string, Omit<ChatPrompt, "delayMs" | "scrollShare">> = {
  "living-room": {
    title: "Furnishing your living room? 🛋️",
    text: "Tell us your room size and we'll suggest the right pieces.",
    cta: "Ask about living room furniture",
    message: "Hi Unisonic, I'm looking for living room furniture.",
  },
  bedroom: {
    title: "Furnishing a bedroom? 🛏️",
    text: "Tell us your room size and we'll suggest the right pieces.",
    cta: "Ask about bedroom furniture",
    message: "Hi Unisonic, I'm looking for bedroom furniture.",
  },
  office: {
    title: "Setting up an office? 💼",
    text: "Tell us your space and team size, and we'll suggest the right pieces.",
    cta: "Ask about office furniture",
    message: "Hi Unisonic, I'm looking for office furniture.",
  },
  children: {
    title: "Making a room for the kids? 🧸",
    text: "Tell us the room size and we'll suggest pieces that fit.",
    cta: "Ask about children's furniture",
    message: "Hi Unisonic, I'm looking for children's furniture.",
  },
  "pantry-cupboard": {
    title: "Planning a pantry? 🍽️",
    text: "Send us your kitchen measurements and we'll help you choose.",
    cta: "Ask about pantry cupboards",
    message: "Hi Unisonic, I'm looking for a pantry cupboard.",
  },
  "under-staircase-cabinets": {
    title: "Using the space under your stairs? 🪜",
    text: "Send us a photo and the measurements, and we'll help you plan it.",
    cta: "Ask about under-staircase cabinets",
    message: "Hi Unisonic, I'm interested in under-staircase cabinets.",
  },
  "custom-made": {
    title: "Have a design in mind? ✏️",
    text: "Send us a photo, sketch or measurements.",
    cta: "Ask about a custom piece",
    message: "Hi Unisonic, I'd like a custom piece made.",
  },
};

const CHOOSE_HELP: Omit<ChatPrompt, "delayMs" | "scrollShare"> = {
  title: "Not sure where to start? 🪑",
  text: "Tell us which room you're furnishing and we'll help you choose.",
  cta: "Help me choose",
  message: "Hi Unisonic, I'd like help choosing furniture.",
};

/**
 * WhatsApp link for a page's general chat buttons (the round phone button and the
 * desktop side rail): the page's own message when it has one, else the general one.
 */
export function getPageWhatsAppUrl(pathname: string | null): string {
  const prompt = getChatPrompt(pathname);
  if (!prompt) return buildWhatsAppUrl(pathname);
  return buildWhatsAppMessageUrl(`${prompt.message} (${SITE_URL}${pathname ?? ""})`);
}

/** The card for a page, or null where it shouldn't show. */
export function getChatPrompt(pathname: string | null): ChatPrompt | null {
  const path = (pathname ?? "/").replace(/\/+$/, "") || "/";

  // Pages that already lead with contact options, or aren't about buying
  if (path === "/contact" || path === "/privacy-policy") return null;
  if (/^\/products\/[^/]+\/[^/]+$/.test(path)) return null; // product pages have the price dock

  if (path === "/") {
    return {
      title: "Hi there! 👋 Welcome to Unisonic.",
      text: "How can we help you today?",
      message: "Hi Unisonic, I'd like some help with furniture.",
      choices: [
        { label: "Wardrobes & bedroom", message: "Hi Unisonic, I'm looking for wardrobes and bedroom furniture." },
        { label: "Office furniture", message: "Hi Unisonic, I'm looking for office furniture." },
        { label: "Kitchen & pantry", message: "Hi Unisonic, I'm looking for a pantry cupboard." },
        { label: "Something custom", message: "Hi Unisonic, I'd like a custom piece made." },
      ],
      // A short greeting first, low beside the button, clear of the hero's buttons.
      // The full card opens when they tap it or scroll past the photo.
      teaser: "Hi there! 👋 How can we help?",
      teaserDelayMs: 3000,
      scrollShare: 1,
      scrollScreens: 0.6,
      seenKey: "unisonic-chat-home-seen",
    };
  }

  if (path === "/products" || path === "/products/all") return { ...CHOOSE_HELP, ...DEFAULTS };

  const room = path.match(/^\/products\/([^/]+)$/)?.[1];
  if (room) return { ...(ROOM_PROMPTS[room] ?? CHOOSE_HELP), ...DEFAULTS };

  const comboId = path.match(/^\/combo-deals\/([^/]+)$/)?.[1];
  const combo = comboId ? comboById(comboId) : undefined;
  if (combo && isPromotionActive()) {
    return {
      title: "🎁 Interested in this combo?",
      text: "Ask us about sizes, finishes or delivery. We'll reply on WhatsApp.",
      cta: "Ask about this combo",
      message: comboWhatsAppMessage(combo),
      ...DEFAULTS,
    };
  }

  if (path === COMBO_HREF && isPromotionActive() && combos.length > 0) {
    return {
      title: "🎁 Ask about our combo deals",
      text: "Which combo are you interested in? We'll reply on WhatsApp.",
      message: "Hi Unisonic, I'm interested in your combo deals.",
      // The four biggest savings, then a general choice, so the card stays short on phones
      choices: [
        ...[...combos]
          .sort((x, y) => y.saving - x.saving)
          .slice(0, 4)
          .map((c) => ({ label: c.short, message: comboWhatsAppMessage(c) })),
        ...(combos.length > 4
          ? [{ label: "Another combo", message: "Hi Unisonic, I'm interested in one of your combo deals." }]
          : []),
      ],
      ...DEFAULTS,
    };
  }

  if (path === PROMOTION.shopHref && isPromotionActive()) {
    return {
      title: "🎄 Season's greetings!",
      text: `Not sure which piece suits your space? Ask us before our Seasonal Offers end on ${PROMOTION.endLabelShort}.`,
      cta: "Ask about the offers",
      message: "Hi Unisonic, I'm interested in the Seasonal Offers.",
      ...DEFAULTS,
    };
  }

  if (path === "/services") {
    return {
      title: "Planning a project? 🏠",
      text: "Tell us about your home or office, and we'll help with the design and space planning.",
      cta: "Tell us about your project",
      message: "Hi Unisonic, I'd like to talk about a furniture project.",
      ...DEFAULTS,
    };
  }

  if (path === "/about") {
    return {
      title: "Want to see our work in person?",
      text: "Visit our main showroom in Kandana, or chat with us here.",
      cta: "Chat with us",
      message: "Hi Unisonic, I'd like to visit your showroom.",
      ...DEFAULTS,
    };
  }

  if (path === "/furniture-shop-near-me") {
    return {
      title: "Planning a visit? 📍",
      text: "Ask us for directions or opening hours.",
      cta: "Ask for directions",
      message: "Hi Unisonic, I'd like directions to your showroom.",
      ...DEFAULTS,
    };
  }

  if (path === "/faq") {
    return {
      title: "Didn't find your answer?",
      text: "Ask us directly. We're happy to help.",
      cta: "Ask a question",
      message: "Hi Unisonic, I have a question.",
      ...DEFAULTS,
    };
  }

  if (path.startsWith("/blogs/")) {
    // Let them read first: later, and only after a good part of the article
    return {
      title: "Planning something similar?",
      text: "Send us a photo of your space and we'll help you choose.",
      cta: "Chat with us",
      message: "Hi Unisonic, I read your article and have a question.",
      delayMs: 25000,
      scrollShare: 0.4,
    };
  }

  return {
    title: "Hi there! 👋",
    text: "Have a question about our furniture? We're happy to help.",
    cta: "Chat with us",
    message: "Hi Unisonic, I'd like to know more about your furniture.",
    ...DEFAULTS,
  };
}
