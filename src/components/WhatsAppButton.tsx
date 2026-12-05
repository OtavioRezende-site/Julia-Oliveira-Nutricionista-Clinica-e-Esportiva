import { useEffect, useState } from 'react';
import { getWhatsAppAnchorProps } from '../config/contact';
import { WhatsAppIcon } from './WhatsAppIcon';

const FLOATING_WHATSAPP_MESSAGE =
  'Olá, Julia! Vim pelo seu site e gostaria de informações para agendar uma consulta.';

const DARK_SECTION_IDS = ['abertura', 'atendimento'] as const;

export function WhatsAppButton() {
  const [overDarkSection, setOverDarkSection] = useState(true);

  useEffect(() => {
    const updateContrast = () => {
      const probeY = window.innerHeight - 44;
      const isDark = DARK_SECTION_IDS.some((id) => {
        const element = document.getElementById(id);
        if (!element) return false;
        const rect = element.getBoundingClientRect();
        return rect.top <= probeY && rect.bottom >= probeY;
      });
      setOverDarkSection(isDark);
    };

    updateContrast();
    window.addEventListener('scroll', updateContrast, { passive: true });
    window.addEventListener('resize', updateContrast, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateContrast);
      window.removeEventListener('resize', updateContrast);
    };
  }, []);

  return (
    <a
      {...getWhatsAppAnchorProps(FLOATING_WHATSAPP_MESSAGE)}
      aria-label="Agendar ou tirar dúvidas pelo WhatsApp"
      className={`fixed right-5 bottom-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full border-2 transition-all duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 sm:right-7 sm:bottom-7 ${
        overDarkSection
          ? 'border-[#183528]/15 bg-[#EFEAE0] text-[#183528] shadow-[0_8px_24px_rgba(10,24,18,0.45)] hover:bg-[#F9F7F2] focus-visible:ring-[#F9F7F2] focus-visible:ring-offset-2 focus-visible:ring-offset-[#183528]'
          : 'border-[#E6DDD0] bg-[#183528] text-[#EFEAE0] shadow-[0_8px_24px_rgba(17,38,29,0.28)] hover:bg-[#11261D] focus-visible:ring-[#183528] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F9F7F2]'
      }`}
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
