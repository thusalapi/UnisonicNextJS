"use client";

import { usePathname } from "next/navigation";
import type { IconType } from "react-icons";
import { FaFacebookF, FaPhoneAlt, FaTiktok, FaWhatsapp } from "react-icons/fa";
import { trackButtonClick } from "@/utils/analytics";
import {
  FACEBOOK_URL,
  TIKTOK_URL,
  PHONE_TEL,
} from "@/lib/contact";
import { getPageWhatsAppUrl } from "@/lib/chatPrompts";
import { usePageWhatsAppUrl } from "@/lib/pageWhatsApp";

/**
 * Social and contact rail, styled after urbanbooth.lk:
 * white icons with a soft shadow, slightly see-through, that brighten,
 * get a faint dark circle and slide 3px left on hover (lift 2px on phones).
 *
 * Unlike Urban Booth (where it only sits on the home-page photo), this stays
 * on screen on every page, so it has a subtle dark glass backing to keep the
 * white icons readable on light backgrounds.
 *
 * - 768px and wider: vertical rail, right edge, centred.
 * - Phones (under 768px): hidden; MobileContactBar shows Call and WhatsApp at the bottom instead.
 *
 * To add Instagram or TikTok later, add an entry to `items`.
 */

type RailItem = {
  key: string;
  label: string;
  href: string;
  icon: IconType;
  external: boolean;
};

const railClass = [
  "fixed z-40 hidden md:flex rounded-full bg-charcoal-900/60 backdrop-blur-md shadow-lg ring-1 ring-white/10 p-1",
  // Phone: row at the bottom centre, clear of the iPhone home bar
  "flex-row gap-2 left-1/2 -translate-x-1/2 bottom-[max(0.6rem,env(safe-area-inset-bottom))]",
  // 521px and wider: vertical rail on the right edge, centred
  "min-[521px]:flex-col min-[521px]:gap-[clamp(0.35rem,0.6vw,0.7rem)]",
  "min-[521px]:left-auto min-[521px]:translate-x-0 min-[521px]:bottom-auto",
  "min-[521px]:top-1/2 min-[521px]:-translate-y-1/2 min-[521px]:right-[clamp(0.75rem,2.5vw,3rem)] xl:right-[clamp(0.5rem,calc((100vw_-_80rem)/2_-_3.75rem),3rem)]",
].join(" ");

const linkClass = [
  "grid place-items-center rounded-full text-white opacity-[0.92]",
  "w-11 h-11 min-[521px]:w-[clamp(2.75rem,3.2vw,3.5rem)] min-[521px]:h-[clamp(2.75rem,3.2vw,3.5rem)]",
  "transition-[opacity,transform,background-color] duration-[250ms]",
  "hover:opacity-100 hover:bg-black/25",
  // Hover movement: lift on phones, slide left on larger screens
  "hover:-translate-y-0.5 min-[521px]:hover:translate-y-0 min-[521px]:hover:-translate-x-[3px]",
  "focus-visible:outline-none focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-gold",
  "motion-reduce:transition-none motion-reduce:hover:translate-x-0 motion-reduce:hover:translate-y-0",
].join(" ");

const iconClass =
  "w-[1.55rem] h-[1.55rem] min-[521px]:w-[clamp(1.55rem,1.65vw,2rem)] min-[521px]:h-[clamp(1.55rem,1.65vw,2rem)] " +
  "[filter:drop-shadow(0_2px_7px_rgba(0,0,0,0.6))]";

export default function FloatingSocialLinks() {
  const pathname = usePathname();
  const pageWhatsAppUrl = usePageWhatsAppUrl();

  const items: RailItem[] = [
    {
      key: "facebook",
      label: "Unisonic on Facebook (opens in a new tab)",
      href: FACEBOOK_URL,
      icon: FaFacebookF,
      external: true,
    },
    {
      key: "tiktok",
      label: "Unisonic on TikTok (opens in a new tab)",
      href: TIKTOK_URL,
      icon: FaTiktok,
      external: true,
    },
    {
      key: "whatsapp",
      label: "Chat with Unisonic on WhatsApp (opens in a new tab)",
      href: pageWhatsAppUrl ?? getPageWhatsAppUrl(pathname),
      icon: FaWhatsapp,
      external: true,
    },
    {
      key: "call",
      label: "Call Unisonic",
      href: PHONE_TEL,
      icon: FaPhoneAlt,
      external: false,
    },
  ];

  return (
    <nav aria-label="Contact Unisonic" className={railClass}>
      {items.map(({ key, label, href, icon: Icon, external }) => (
        <a
          key={key}
          href={href}
          aria-label={label}
          title={label.replace(" (opens in a new tab)", "")}
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          onClick={() => trackButtonClick(`floating_${key}`, window.location.href)}
          className={linkClass}
        >
          <Icon aria-hidden="true" className={iconClass} />
        </a>
      ))}
    </nav>
  );
}
