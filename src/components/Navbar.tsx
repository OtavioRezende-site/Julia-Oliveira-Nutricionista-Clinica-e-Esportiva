import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CONTACT_CONFIG, getWhatsAppAnchorProps } from '../config/contact';
import { WhatsAppIcon } from './WhatsAppIcon';

const NAV_ITEMS = [
  { id: 'apresentacao', label: 'Sobre', href: '#apresentacao' },
  { id: 'atuacao', label: 'Atuação', href: '#atuacao' },
  { id: 'protocolos', label: 'Protocolos', href: '#protocolos' },
  { id: 'atendimento', label: 'Atendimento', href: '#atendimento' },
  { id: 'avaliacao', label: 'Avaliação', href: '#avaliacao' },
  { id: 'localizacao', label: 'Localização', href: '#localizacao' },
  { id: 'contato', label: 'Contato', href: '#contato' },
] as const;

const SECTION_IDS = [
  'abertura',
  'apresentacao',
  'atuacao',
  'protocolos',
  'atendimento',
  'avaliacao',
  'localizacao',
  'contato',
] as const;

const NAVBAR_DESKTOP_WHATSAPP_MSG =
  'Olá, Julia! Gostaria de verificar os horários disponíveis para agendar minha consulta.';
const NAVBAR_MOBILE_WHATSAPP_MSG =
  'Olá, Julia! Acessei o menu do seu site e gostaria de agendar minha consulta.';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('abertura');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);

      const reachedBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;

      if (reachedBottom) {
        setActiveSection('contato');
        return;
      }

      let current = 'abertura';
      for (const id of SECTION_IDS) {
        const element = document.getElementById(id);
        if (!element) continue;
        const rect = element.getBoundingClientRect();
        if (rect.top <= 140) {
          current = id;
        }
      }

      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };

    const desktopMedia = window.matchMedia('(min-width: 1024px)');
    const handleMediaChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setMobileOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    desktopMedia.addEventListener('change', handleMediaChange);

    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      desktopMedia.removeEventListener('change', handleMediaChange);
    };
  }, [mobileOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  const useSolidSurface = isScrolled || mobileOpen;

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-40 transition-colors duration-200 ${
        useSolidSurface
          ? 'border-b border-[#D8CEBE]/80 bg-[#F9F7F2]/95 text-[#183528] backdrop-blur-md'
          : 'border-b border-transparent bg-transparent text-[#F9F7F2]'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4 px-5 sm:gap-8 sm:px-8">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#abertura"
          onClick={handleLinkClick}
          className={`font-display text-xl font-medium tracking-tight whitespace-nowrap shrink-0 rounded-sm transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 ${
            useSolidSurface
              ? 'text-[#183528] focus-visible:ring-[#183528] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F9F7F2]'
              : 'text-[#F9F7F2] focus-visible:ring-[#F9F7F2] focus-visible:ring-offset-2 focus-visible:ring-offset-[#142D22]'
          }`}
        >
          Julia Oliveira
        </a>

        {/* Zone 2: Clean single-line anchor links with scroll spy */}
        <nav
          aria-label="Navegação principal"
          className={`hidden lg:flex items-center gap-5 xl:gap-7 text-sm font-medium ${
            useSolidSurface ? 'text-[#4B5850]' : 'text-[#E6DDD0]'
          }`}
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'location' : undefined}
                className={`relative py-1 whitespace-nowrap shrink-0 rounded-sm transition-colors duration-150 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:transition-all after:duration-200 focus-visible:outline-none focus-visible:ring-2 ${
                  isActive ? 'after:w-full font-semibold' : 'after:w-0 hover:after:w-full'
                } ${
                  useSolidSurface
                    ? `${
                        isActive ? 'text-[#183528]' : 'hover:text-[#183528]'
                      } after:bg-[#183528] focus-visible:ring-[#183528] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F9F7F2]`
                    : `${
                        isActive ? 'text-white' : 'hover:text-white'
                      } after:bg-[#F9F7F2] focus-visible:ring-[#F9F7F2] focus-visible:ring-offset-4 focus-visible:ring-offset-[#142D22]`
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary CTA + accessible mobile contact link & menu toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href="#contato"
            onClick={handleLinkClick}
            className={`inline-flex min-h-[40px] items-center justify-center rounded-xl px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 sm:hidden focus-visible:outline-none focus-visible:ring-2 ${
              useSolidSurface
                ? 'bg-[#183528] text-[#F9F7F2] hover:bg-[#11261D] focus-visible:ring-[#183528]'
                : 'bg-[#EFEAE0] text-[#183528] hover:bg-[#F9F7F2] focus-visible:ring-[#F9F7F2]'
            }`}
          >
            Contato
          </a>

          <a
            {...getWhatsAppAnchorProps(NAVBAR_DESKTOP_WHATSAPP_MSG)}
            aria-label={`Agendar consulta — ${CONTACT_CONFIG.whatsappNotice}`}
            className={`hidden sm:inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 ${
              useSolidSurface
                ? 'bg-[#183528] text-[#F9F7F2] hover:bg-[#11261D] focus-visible:ring-[#183528] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F9F7F2]'
                : 'bg-[#EFEAE0] text-[#183528] hover:bg-[#F9F7F2] focus-visible:ring-[#F9F7F2] focus-visible:ring-offset-2 focus-visible:ring-offset-[#142D22]'
            }`}
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0" />
            <span>Agendar consulta</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border transition-colors duration-150 lg:hidden focus-visible:outline-none focus-visible:ring-2 ${
              useSolidSurface
                ? 'border-[#D8CEBE] text-[#183528] hover:bg-[#F2EDE3] focus-visible:ring-[#183528]'
                : 'border-[#F9F7F2]/35 text-[#F9F7F2] hover:bg-[#F9F7F2]/10 focus-visible:ring-[#F9F7F2]'
            }`}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-[#D8CEBE] bg-[#F9F7F2] px-5 py-6 text-[#183528] lg:hidden"
        >
          <nav aria-label="Navegação móvel" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={handleLinkClick}
                  aria-current={isActive ? 'location' : undefined}
                  className={`flex min-h-[44px] items-center justify-between rounded-xl px-3 text-base transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#183528] ${
                    isActive
                      ? 'bg-[#EFEAE0] font-semibold text-[#183528]'
                      : 'font-medium text-[#34413A] hover:bg-[#F2EDE3] hover:text-[#183528]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="text-xs font-medium text-[#3A5347]">Atual</span>
                  )}
                </a>
              );
            })}
            <div className="mt-4 space-y-2.5 border-t border-[#D8CEBE] pt-4">
              <a
                {...getWhatsAppAnchorProps(NAVBAR_MOBILE_WHATSAPP_MSG)}
                onClick={handleLinkClick}
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#183528] px-5 py-3 text-center text-sm font-medium text-[#F9F7F2] transition-colors hover:bg-[#11261D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#183528] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F9F7F2]"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>Agendar minha consulta</span>
              </a>
              <p className="flex items-center justify-center gap-1.5 text-xs text-[#4B5850]">
                <WhatsAppIcon className="h-3.5 w-3.5 shrink-0 text-[#3A5347]" />
                <span>{CONTACT_CONFIG.whatsappNotice}</span>
              </p>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
