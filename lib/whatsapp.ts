export const WHATSAPP_MESSAGE = 'Hi Dr. ARK, I saw your website and wanted to ask whether the Rebuild might be suitable for me.';

export function whatsappUrl(number: string, source: string, page: string): string {
  const text = `${WHATSAPP_MESSAGE} (ref: ${source}-${page})`;
  return `https://wa.me/${number.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`;
}
