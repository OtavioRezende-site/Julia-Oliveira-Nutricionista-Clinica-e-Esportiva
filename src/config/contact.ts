export const CONTACT_CONFIG = {
  // Insira aqui o número real do WhatsApp com DDI + DDD (ex.: '5581999999999')
  whatsappNumber: '',
  whatsappNotice: 'Agendamento pelo WhatsApp',
  instagramUrl: 'https://www.instagram.com/juliaolvnutri/',
  instagramHandle: '@juliaolvnutri',
  instagramName: 'Instagram',
} as const;

export const PROFESSIONAL_INFO = {
  name: 'Julia Oliveira',
  role: 'Nutricionista Clínica e Esportiva',
  crn: 'CRN 43418',
  phrase: 'Seu objetivo é minha prioridade!',
  cities: ['Paulista', 'Olinda', 'Recife'] as const,
} as const;

export function buildWhatsAppUrl(message: string): string {
  const encodedMessage = encodeURIComponent(message);
  const digits = CONTACT_CONFIG.whatsappNumber.replace(/\D/g, '');

  if (digits.length > 0) {
    return `https://wa.me/${digits}?text=${encodedMessage}`;
  }

  return `https://api.whatsapp.com/send?text=${encodedMessage}`;
}

export function getWhatsAppAnchorProps(message: string) {
  return {
    href: buildWhatsAppUrl(message),
    target: '_blank' as const,
    rel: 'noopener noreferrer',
  };
}

export function getInstagramAnchorProps() {
  return {
    href: CONTACT_CONFIG.instagramUrl,
    target: '_blank' as const,
    rel: 'noopener noreferrer',
  };
}
