/** Turnea's WhatsApp number in international format, digits only (e.g. 5076XXXXXXX). */
export const WHATSAPP_NUMBER = '50763259635';

/** A wa.me link that opens a chat with Turnea, with the message already written. */
export const whatsappLink = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
