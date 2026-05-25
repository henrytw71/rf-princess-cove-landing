/** Replace with your agent's WhatsApp number (country code, no + or spaces). */
export const WHATSAPP_PHONE = "60123456789";

export type WhatsAppIntent =
  | "general"
  | "unit"
  | "price-list"
  | "floor-plan";

const MESSAGES: Record<WhatsAppIntent, string> = {
  general:
    "Hi, I'm interested in R&F Princess Cove. Please share available units.",
  unit: "Hi, I'd like to enquire about available units for:",
  "price-list":
    "Hi, please send me the latest price list for R&F Princess Cove.",
  "floor-plan": "Hi, I'd like to view floor plans for R&F Princess Cove.",
};

export function buildWhatsAppUrl(
  intent: WhatsAppIntent,
  detail?: string
): string {
  let text = MESSAGES[intent];
  if (intent === "unit" && detail) {
    text = `${text} ${detail}`;
  }
  const encoded = encodeURIComponent(text);
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encoded}`;
}
