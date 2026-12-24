export const PHONE_DISPLAY = "+91 89572 32831";
export const WHATSAPP_NUMBER = "918957232831";

export function whatsappUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
