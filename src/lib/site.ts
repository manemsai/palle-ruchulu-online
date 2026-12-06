export const WHATSAPP_NUMBER = "919848803193";
export const WHATSAPP_DISPLAY = "+91 98488 03193";

export const WHATSAPP_DEFAULT_MESSAGE =
  "Hi Palle Ruchulu! I want to order pickles. Please help me place my order.";

export function waLink(message: string = WHATSAPP_DEFAULT_MESSAGE) {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
