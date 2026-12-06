export const WHATSAPP_DISPLAY = '80723 79991';
export const WHATSAPP_NUMBER = '918072379991';
export const WHATSAPP_BASE_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

export const INSTAGRAM_ACCOUNTS = [
  {
    handle: '@brandora.innn',
    url: 'https://www.instagram.com/brandora.innn?dmpr=MWFtMmh0OW1uOThxNg%3D%3D&utm_source=qr',
  },
  {
    handle: '@aruxfl._',
    url: 'https://www.instagram.com/aruxfl._?knvt=MWk3cnE5bG9wanR4',
  },
];

/**
 * Generates a WhatsApp deep link with a pre-filled BRANDORA STUDIO enquiry message.
 */
export function buildWhatsAppEnquiryUrl({ service, price, details } = {}) {
  if (!service && !details) {
    return WHATSAPP_BASE_URL;
  }

  const parts = ['Hello BRANDORA STUDIO, I would like to make an enquiry.'];
  if (service) {
    parts.push(`Service / Package: ${service}`);
  }
  if (price) {
    parts.push(`Price: ${price}`);
  }
  if (details) {
    parts.push(details);
  }

  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(parts.join('\n'))}`;
}
