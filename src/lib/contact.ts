// Contact details for Las Mejores Carnes de Cuenca.
// WHATSAPP_NUMBER is a placeholder until the business shares its real WhatsApp Business number
// (international format, digits only: 593 + number without the leading 0).
export const WHATSAPP_NUMBER = "593999999999";

export const DEFAULT_WHATSAPP_MESSAGE =
  "¡Hola! Quisiera cotizar productos de Las Mejores Carnes de Cuenca.";

export function whatsappLink(message: string = DEFAULT_WHATSAPP_MESSAGE): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const SOCIAL_LINKS = {
  facebook: "https://www.facebook.com/",
  instagram: "https://www.instagram.com/",
  tiktok: "https://www.tiktok.com/",
} as const;

export const LOCATION = "Cuenca, Ecuador";

export const BUSINESS_HOURS = [
  { days: "Lunes a sábado", hours: "7:00 – 19:00" },
  { days: "Domingos", hours: "7:00 – 13:00" },
];
