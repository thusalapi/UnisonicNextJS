import { permanentRedirect } from "next/navigation";

// The Christmas Sale became Seasonal Offers: old links (ads, WhatsApp, Google) forward there.
export default function ChristmasSaleRedirect() {
  permanentRedirect("/seasonal-offers");
}
