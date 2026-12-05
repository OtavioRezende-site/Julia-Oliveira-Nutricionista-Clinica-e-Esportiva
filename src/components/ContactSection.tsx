import { ArrowUpRight, Instagram } from 'lucide-react';
import {
  CONTACT_CONFIG,
  PROFESSIONAL_INFO,
  getInstagramAnchorProps,
  getWhatsAppAnchorProps,
} from '../config/contact';
import { Reveal } from './Reveal';
import { WhatsAppIcon } from './WhatsAppIcon';

const CONTACT_WHATSAPP_MSG =
  'Olá, Julia! Vim pelo seu site e gostaria de saber mais sobre horários e atendimento.';

export function ContactSection() {
  return (
    <section id="contato" className="section-bg-contact pt-32 pb-20 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-32">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column: Simple invitation */}
          <Reveal className="lg:col-span-6">
              <p className="text-sm font-medium text-[#3A5347]">Contato</p>
              <h2 className="mt-4 font-display text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.12] tracking-[-0.015em] text-[#183528]">
                Entre em contato para saber mais sobre o atendimento
              </h2>
              <p className="mt-5 max-w-xl text-base leading-[1.7] text-[#34413A] sm:text-lg">
                Para tirar dúvidas sobre os protocolos ou agendar sua consulta com Julia Oliveira,
                fale diretamente pelo WhatsApp ou acompanhe seu trabalho pelo Instagram.
              </p>

              <div className="mt-10 border-t border-[#D8CEBE] pt-6 text-sm text-[#4B5850]">
                <p>
                  Atendimento presencial em Paulista, Olinda e Recife <span aria-hidden="true">·</span>{' '}
                  Atendimento on-line <span aria-hidden="true">·</span>{' '}
                  <span className="tabular-nums">{PROFESSIONAL_INFO.crn}</span>
                </p>
              </div>
          </Reveal>

          {/* Right column: Direct WhatsApp & Instagram contact panel */}
          <Reveal delay={0.1} className="lg:col-span-6">
              <div className="rounded-2xl border border-[#D8CEBE] bg-[#F2EDE3]/80 p-7 sm:p-10">
                <p className="text-xs font-medium tracking-wide text-[#4B5850]">
                  Atendimento e agendamento
                </p>

                <p className="mt-3 font-display text-3xl font-medium tracking-tight text-[#183528]">
                  Fale com Julia Oliveira
                </p>

                <p className="mt-3 text-base leading-[1.7] text-[#34413A]">
                  Envie uma mensagem direta pelo WhatsApp para consultar disponibilidade de datas e
                  escolher o melhor formato para a sua rotina.
                </p>

                <div className="mt-8 space-y-4">
                  <div className="flex flex-wrap items-center gap-4">
                    <a
                      {...getWhatsAppAnchorProps(CONTACT_WHATSAPP_MSG)}
                      className="inline-flex min-h-[48px] w-full max-w-full items-center justify-center gap-2.5 rounded-xl bg-[#183528] px-6 py-3.5 text-center text-sm font-medium text-[#F9F7F2] sm:w-auto sm:px-7 sm:whitespace-nowrap transition-colors duration-150 hover:bg-[#11261D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#183528] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F2EDE3]"
                    >
                      <WhatsAppIcon className="h-4 w-4 shrink-0" />
                      <span>Agendar pelo WhatsApp</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </a>

                    <a
                      {...getInstagramAnchorProps()}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-sm text-sm font-medium text-[#183528] underline decoration-[#C6B89E] underline-offset-4 transition-colors hover:decoration-[#183528] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#183528]"
                    >
                      <Instagram className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{CONTACT_CONFIG.instagramHandle}</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </a>
                  </div>

                  <p className="flex items-center gap-2 text-xs font-medium text-[#4B5850]">
                    <WhatsAppIcon className="h-3.5 w-3.5 shrink-0 text-[#3A5347]" />
                    <span>{CONTACT_CONFIG.whatsappNotice}</span>
                  </p>
                </div>
              </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
