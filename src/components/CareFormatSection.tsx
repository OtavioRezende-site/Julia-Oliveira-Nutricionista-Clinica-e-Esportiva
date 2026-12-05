import { useState } from 'react';
import { ArrowUpRight, MapPin, Video } from 'lucide-react';
import { CONTACT_CONFIG, getWhatsAppAnchorProps } from '../config/contact';
import { Reveal } from './Reveal';
import { WhatsAppIcon } from './WhatsAppIcon';
import studioImage from '../assets/images/consultation_studio_detail_1796510371390.jpg';

const STUDIO_IMAGE_PATH = studioImage;

export function CareFormatSection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="atendimento"
      className="section-bg-care pt-32 pb-20 text-[#F9F7F2] sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-32"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Top split: Headline + serene studio atmosphere */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-6">
            <p className="text-sm font-medium tracking-[0.01em] text-[#D8CEBE]">
              Modalidades de atendimento
            </p>
            <h2 className="mt-4 font-display text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.12] tracking-[-0.015em] text-[#F9F7F2]">
              Atendimento presencial e on-line
            </h2>
            <p className="mt-5 max-w-xl text-base leading-[1.7] tracking-[0.005em] text-[#E6DDD0]">
              Você pode escolher a forma de atendimento mais conveniente para a sua rotina, seja
              pessoalmente ou à distância.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-[#F9F7F2]/15 bg-[#11261D] aspect-[16/9]">
              {!imageError ? (
                <img
                  src={STUDIO_IMAGE_PATH}
                  alt="Ambiente acolhedor de consultório com mesa de madeira clara, poltrona em linho verde profundo e vaso cerâmico com folhagens secas à luz natural"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover object-center"
                />
              ) : (
                <div className="flex h-full min-h-[240px] flex-col items-center justify-center gap-3 bg-[#11261D] p-8 text-center">
                  <MapPin className="h-7 w-7 text-[#D8CEBE]" aria-hidden="true" />
                  <p className="font-display text-lg text-[#F9F7F2]">
                    Paulista, Olinda, Recife e On-line
                  </p>
                </div>
              )}
            </div>
          </Reveal>
        </div>

        {/* Bottom 2-column comparison separated by clean hairlines */}
        <div className="mt-16 grid grid-cols-1 gap-10 border-t border-[#F9F7F2]/15 pt-12 md:grid-cols-2 md:gap-14">
          {/* Presencial */}
          <Reveal delay={0.05} className="flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2.5 text-sm font-medium text-[#D8CEBE]">
                <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Atendimento Presencial</span>
              </div>

              <h3 className="mt-3 font-display text-2xl font-medium text-[#F9F7F2] sm:text-3xl">
                Paulista, Olinda e Recife
              </h3>

              <p className="mt-4 text-base leading-[1.7] tracking-[0.005em] text-[#DFD6C7]">
                Atendimento presencial disponível nessas três cidades, para quem prefere o encontro
                pessoalmente.
              </p>

              <div className="mt-6 space-y-3">
                <a
                  {...getWhatsAppAnchorProps(
                    'Olá, Julia! Gostaria de agendar um atendimento presencial em Paulista, Olinda ou Recife.'
                  )}
                  className="inline-flex min-h-[44px] max-w-full items-center gap-2 rounded-xl border border-[#F9F7F2]/30 px-6 py-3 text-sm font-medium text-[#F9F7F2] sm:whitespace-nowrap transition-colors duration-150 hover:bg-[#F9F7F2] hover:text-[#183528] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9F7F2]"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0" />
                  <span>Agendar atendimento presencial</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>

                <p className="flex items-center gap-2 text-xs font-medium text-[#D8CEBE]">
                  <WhatsAppIcon className="h-3.5 w-3.5 shrink-0" />
                  <span>{CONTACT_CONFIG.whatsappNotice}</span>
                </p>
              </div>
            </div>
          </Reveal>

          {/* On-line */}
          <Reveal
            delay={0.12}
            className="flex flex-col justify-between border-t border-[#F9F7F2]/15 pt-10 md:border-t-0 md:border-l md:pt-0 md:pl-14"
          >
            <div>
              <div className="flex items-center gap-2.5 text-sm font-medium text-[#D8CEBE]">
                <Video className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Atendimento On-line</span>
              </div>

              <h3 className="mt-3 font-display text-2xl font-medium text-[#F9F7F2] sm:text-3xl">
                Onde você estiver
              </h3>

              <p className="mt-4 text-base leading-[1.7] tracking-[0.005em] text-[#DFD6C7]">
                Uma opção prática para realizar seu acompanhamento à distância, mantendo a mesma
                atenção ao seu objetivo.
              </p>

              <div className="mt-6 space-y-3">
                <a
                  {...getWhatsAppAnchorProps(
                    'Olá, Julia! Gostaria de agendar um atendimento on-line.'
                  )}
                  className="inline-flex min-h-[44px] max-w-full items-center gap-2 rounded-xl bg-[#EFEAE0] px-6 py-3 text-sm font-medium text-[#183528] sm:whitespace-nowrap transition-colors duration-150 hover:bg-[#F9F7F2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9F7F2]"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0" />
                  <span>Quero atendimento on-line</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>

                <p className="flex items-center gap-2 text-xs font-medium text-[#D8CEBE]">
                  <WhatsAppIcon className="h-3.5 w-3.5 shrink-0" />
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
