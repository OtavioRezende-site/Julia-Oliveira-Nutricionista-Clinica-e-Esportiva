import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CONTACT_CONFIG, PROFESSIONAL_INFO, getWhatsAppAnchorProps } from '../config/contact';
import { Reveal } from './Reveal';
import { WhatsAppIcon } from './WhatsAppIcon';

const NUTRITIONIST_PHOTO_PATH = `${import.meta.env.BASE_URL}assets/aistudio/Screenshot_20261205_195125_Instagram_fbcbf6ff.jpg`;

export function AboutSection() {
  const [photoError, setPhotoError] = useState(false);

  return (
    <section
      id="apresentacao"
      className="section-bg-about pt-32 pb-20 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-32"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Portrait frame with Julia Oliveira's real photo */}
          <Reveal className="lg:col-span-5">
            <figure className="relative overflow-hidden rounded-2xl border border-[#D8CEBE] bg-[#E9E1D3] p-3.5 sm:p-5">
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl border border-[#CFC2AC] bg-[#E7DEC9]">
                {!photoError ? (
                  <img
                    src={NUTRITIONIST_PHOTO_PATH}
                    alt="Retrato de Julia Oliveira, nutricionista clínica e esportiva"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                    onError={() => setPhotoError(true)}
                    className="h-full w-full scale-[1.03] object-cover object-[56%_16%]"
                  />
                ) : (
                  <div className="flex h-full flex-col items-center justify-center bg-gradient-to-b from-[#F5F1E9] to-[#E7DEC9] p-6 text-center">
                    <span className="font-display text-3xl font-medium text-[#183528]">JO</span>
                    <p className="mt-3 font-display text-xl text-[#183528]">
                      {PROFESSIONAL_INFO.name}
                    </p>
                    <p className="mt-1 text-xs text-[#4B5850]">{PROFESSIONAL_INFO.role}</p>
                  </div>
                )}
              </div>
            </figure>
          </Reveal>

          {/* Editorial presentation copy */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <p className="text-sm font-medium text-[#3A5347]">Apresentação</p>

            <h2 className="mt-4 font-display text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.12] tracking-[-0.015em] text-[#183528]">
              Julia Oliveira
            </h2>

            <p className="mt-3 text-sm font-medium text-[#4B5850] tabular-nums">
              {PROFESSIONAL_INFO.role} <span aria-hidden="true">·</span> {PROFESSIONAL_INFO.crn}
            </p>

            <blockquote className="mt-8 border-y border-[#D8CEBE] py-6">
              <p className="font-display text-2xl italic leading-snug text-[#183528] sm:text-[1.75rem]">
                “{PROFESSIONAL_INFO.phrase}”
              </p>
            </blockquote>

            <div className="mt-8 text-base leading-[1.75] text-[#34413A]">
              <p>
                Julia Oliveira atua como nutricionista clínica e esportiva (CRN 43418), com
                atendimentos presenciais em Paulista, Olinda e Recife, além de atendimento on-line.
              </p>
            </div>

            <div className="mt-9 space-y-3">
              <div className="flex flex-wrap items-center gap-5 sm:gap-6">
                <a
                  {...getWhatsAppAnchorProps(
                    'Olá, Julia! Li sua apresentação no site e gostaria de agendar minha consulta.'
                  )}
                  className="inline-flex min-h-[44px] max-w-full items-center justify-center gap-2 rounded-xl bg-[#183528] px-6 py-3 text-center text-sm font-medium text-[#F9F7F2] sm:whitespace-nowrap transition-colors duration-150 hover:bg-[#11261D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#183528] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F2EDE3]"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0" />
                  <span>Quero agendar minha consulta</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href="#atuacao"
                  className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#183528] underline decoration-[#D8CEBE] underline-offset-4 transition-colors duration-150 hover:decoration-[#183528] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#183528] rounded-sm"
                >
                  Ver áreas de atuação
                </a>
              </div>

              <p className="inline-flex items-center gap-2 text-xs font-medium text-[#4B5850]">
                <WhatsAppIcon className="h-3.5 w-3.5 shrink-0 text-[#3A5347]" />
                <span>{CONTACT_CONFIG.whatsappNotice}</span>
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
