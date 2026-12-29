// Adds a short ad code, such as "(Ref: FB-9508)", to WhatsApp messages so the
// sales team can see which ad a chat came from. The code is built from the
// address the visitor landed on (Facebook adds utm_source and utm_campaign to
// ad links). Nothing is stored on the visitor's device or sent anywhere.

const SOURCE_PREFIX: Record<string, string> = {
  fb: "FB",
  facebook: "FB",
  ig: "IG",
  instagram: "IG",
  tt: "TT",
  tiktok: "TT",
};

const REF_AT_END = /\s*\(Ref: [A-Z0-9-]+\)$/;

/** "?utm_source=fb&utm_campaign=120254853795080209" -> "FB-9508"; null when it isn't an ad link. */
export function adCodeFromQuery(search: string): string | null {
  const params = new URLSearchParams(search);
  const campaign = (params.get("utm_campaign") ?? "").trim();
  if (!campaign) return null;

  // Meta campaign IDs are long numbers whose last 4 digits are the same for
  // every campaign in the ad account, so use the 4 digits before those.
  const name = /^\d{12,}$/.test(campaign)
    ? campaign.slice(-8, -4)
    : campaign
        .toUpperCase()
        .replace(/[^A-Z0-9]+/g, "-")
        .slice(0, 20)
        .replace(/^-+|-+$/g, "");
  if (!name) return null;

  const source = (params.get("utm_source") ?? "").trim().toLowerCase();
  return `${SOURCE_PREFIX[source] ?? "AD"}-${name}`;
}

/** Puts the code at the end of a WhatsApp link's message. Other links come back unchanged. */
export function withAdCode(href: string, code: string): string {
  let url: URL;
  try {
    url = new URL(href);
  } catch {
    return href;
  }
  if (url.hostname !== "wa.me" && url.hostname !== "api.whatsapp.com") return href;

  const message = (url.searchParams.get("text") ?? "").replace(REF_AT_END, "") || "Hi Unisonic";
  url.searchParams.set("text", `${message}\n(Ref: ${code})`);
  // encodeURIComponent (not "+" for spaces) matches the site's other WhatsApp links.
  url.search = Array.from(url.searchParams.entries())
    .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(value)}`)
    .join("&");
  return url.toString();
}
