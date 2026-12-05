import { ArrowUpRight, Instagram } from 'lucide-react';
import { CONTACT_CONFIG, PROFESSIONAL_INFO, getInstagramAnchorProps } from '../config/contact';
import { Reveal } from './Reveal';

const FOOTER_LINKS = [
  { label: 'Abertura', href: '#abertura' },
  { label: 'Apresentação', href: '#apresentacao' },
  { label: 'Atuação', href: '#atuacao' },
  { label: 'Protocolos', href: '#protocolos' },
  { label: 'Atendimento', href: '#atendimento' },
  { label: 'Pré-avaliação', href: '#avaliacao' },
  { label: 'Localização', href: '#localizacao' },
  { label: 'Contato', href: '#contato' },
];

export function Footer() {
  return (
    <footer className="section-bg-footer pt-24 pb-24 text-[#183528] sm:pt-28 sm:pb-14">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <Reveal amount={0.1}>
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start">
          {/* Brand & CRN */}
          <div className="md:col-span-5">
            <p className="font-display text-2xl font-medium tracking-tight">
              {PROFESSIONAL_INFO.name}
            </p>
            <p className="mt-1.5 text-sm text-[#34413A] tabular-nums">
              {PROFESSIONAL_INFO.role} <span aria-hidden="true">·</span> {PROFESSIONAL_INFO.crn}
            </p>
            <p className="mt-4 font-display text-base italic text-[#3A5347]">
              “{PROFESSIONAL_INFO.phrase}”
            </p>
          </div>

          {/* Anchor navigation */}
          <nav aria-label="Navegação do rodapé" className="md:col-span-4">
            <p className="text-xs font-medium tracking-wide text-[#4B5850]">Navegação</p>
            <ul className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2 text-sm text-[#34413A]">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex min-h-[36px] items-center rounded-sm transition-colors hover:text-[#183528] hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#183528]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Locations & Instagram */}
          <div className="md:col-span-3">
            <p className="text-xs font-medium tracking-wide text-[#4B5850]">Atendimento</p>
            <p className="mt-3 text-sm leading-relaxed text-[#34413A]">
              Paulista, Olinda e Recife
              <br />
              Atendimento on-line
            </p>
            <a
              {...getInstagramAnchorProps()}
              className="mt-4 inline-flex min-h-[40px] items-center gap-1.5 rounded-sm text-sm font-medium text-[#183528] underline decoration-[#C6B89E] underline-offset-4 transition-colors hover:decoration-[#183528] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#183528]"
            >
              <Instagram className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                {CONTACT_CONFIG.instagramName} {CONTACT_CONFIG.instagramHandle}
              </span>
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-[#D8CEBE] pt-6 text-xs text-[#4B5850] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {PROFESSIONAL_INFO.name}. Todos os direitos reservados.
          </p>
          <p className="tabular-nums">
            {PROFESSIONAL_INFO.name} <span aria-hidden="true">·</span> {PROFESSIONAL_INFO.crn}
          </p>
        </div>
        </Reveal>
      </div>
    </footer>
  );
}
