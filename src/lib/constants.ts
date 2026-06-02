export const WHATSAPP_NUMBER = "6285717237647";
export const WHATSAPP_MESSAGE = encodeURIComponent(
  "Hallo, saya ingin mengetahui lokasi jualan BCA hari ini."
);
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`;

export const FACEBOOK_URL =
  "https://www.facebook.com/profile.php?id=61551691674105";

export const NAV_LINKS = [
  { label: "Beranda", href: "#hero" },
  { label: "Menu", href: "#menu" },
  { label: "Lokasi", href: "#lokasi" },
  { label: "Testimoni", href: "#testimoni" },
] as const;
