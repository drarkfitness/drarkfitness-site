export const WHATSAPP_MESSAGE = 'Hi Dr. ARK, I saw your website and would like to ask about coaching.';

export function whatsappUrl(number: string, source: string, page: string): string {
  const text = `${WHATSAPP_MESSAGE} (ref: ${source}-${page})`;
  return `https://wa.me/${number.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`;
}
