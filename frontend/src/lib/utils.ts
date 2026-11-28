/**
 * Domain final website, contoh "https://vordev.id". Dipakai saat build untuk canonical,
 * og:url, gambar preview WhatsApp, dan sitemap.xml. Kosong = bagian itu dilewati.
 */
export const SITE_URL = "";

/** Join conditional classes. */
export function cn(...values: Array<string | false | null | undefined>): string {
  return values.filter(Boolean).join(" ");
}

export const BRAND_CONTACTS = {
  whatsappNumber: "6285920014454",
  whatsappDisplay: "+62 859-2001-4454",
  email: "vordevofficial@gmail.com",
  socials: [
    { name: "Instagram", href: "https://www.instagram.com/vordevofficial/" },
    { name: "TikTok", href: "https://www.tiktok.com/@vordevofficial" },
    {
      name: "Facebook",
      href: "https://www.facebook.com/profile.php?id=61595953353847",
    },
    { name: "X", href: "https://x.com/vordevofficial" },
  ],
} as const;

/** WhatsApp chat link with a prefilled message. */
export const waLink = (text: string): string =>
  `https://wa.me/${BRAND_CONTACTS.whatsappNumber}?text=${encodeURIComponent(text)}`;

/** Standard consultation message, e.g. consultLink("pembuatan Company Profile"). */
export const consultLink = (topic: string): string =>
  waLink(`Halo VORDEV, saya ingin konsultasi mengenai ${topic} untuk bisnis saya.`);

/** Cek WebGL tanpa menahan konteksnya (dipakai sebelum mengunduh three.js). */
export function hasWebGL(): boolean {
  const gl = document.createElement("canvas").getContext("webgl2") ?? document.createElement("canvas").getContext("webgl");
  gl?.getExtension("WEBGL_lose_context")?.loseContext();
  return !!gl;
}
