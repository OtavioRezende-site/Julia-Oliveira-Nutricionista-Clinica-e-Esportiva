import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Sprout } from 'lucide-react';
import { CONTACT_CONFIG, getWhatsAppAnchorProps } from '../config/contact';
import { Reveal } from './Reveal';
import { WhatsAppIcon } from './WhatsAppIcon';
import practiceImage from '../assets/images/clinical_sports_balance_1796510370834.jpg';

const PRACTICE_IMAGE_PATH = practiceImage;

type FocusAreaId = 'Nutrição Clínica' | 'Nutrição Esportiva';

const FOCUS_OPTIONS: Array<{
  id: FocusAreaId;
  index: string;
  title: string;
  summary: string;
  detail: string;
}> = [
  {
    id: 'Nutrição Clínica',
    index: '01.',
    title: 'Nutrição Clínica',
    summary:
      'Área dedicada ao cuidado com a saúde e o equilíbrio do organismo por meio da alimentação cotidiana.',
    detail:
      'Considera os hábitos alimentares, a rotina e as necessidades individuais de cada pessoa para cuidar do bem-estar no dia a dia.',
  },
  {
    id: 'Nutrição Esportiva',
    index: '02.',
    title: 'Nutrição Esportiva',
    summary:
      'Área voltada para quem pratica atividades físicas ou esportes e busca cuidar da alimentação junto aos treinos.',
    detail:
      'Relaciona as escolhas alimentares à prática esportiva, apoiando a disposição, a energia durante os exercícios e a recuperação do corpo.',
  },
];

export function PracticeSection() {
  const [selectedFocus, setSelectedFocus] = useState<FocusAreaId>('Nutrição Clínica');
  const [imageError, setImageError] = useState(false);

  const activeItem =
    FOCUS_OPTIONS.find((item) => item.id === selectedFocus) ?? FOCUS_OPTIONS[0];

  return (
    <section id="atuacao" className="section-bg-practice pt-28 pb-20 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-32">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Section header */}
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#3A5347]">Áreas de atuação</p>
            <h2 className="mt-4 font-display text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.12] tracking-[-0.015em] text-[#183528]">
              Nutrição clínica e esportiva
            </h2>
            <p className="mt-5 text-base leading-[1.7] text-[#34413A] sm:text-lg">
              Conheça, de forma simples, o papel de cada área no cuidado com a alimentação e com os
              seus objetivos.
            </p>
          </div>
        </Reveal>

        {/* Editorial asymmetric layout */}
        <div className="mt-14 grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Interactive focus chapters without card soup */}
          <Reveal delay={0.06} className="lg:col-span-7">
              <div className="divide-y divide-[#D8CEBE] border-y border-[#D8CEBE]">
                {FOCUS_OPTIONS.map((item) => {
                  const isActive = item.id === selectedFocus;
                  return (
                    <div key={item.id} className="py-7 sm:py-8">
                      <button
                        type="button"
                        onClick={() => setSelectedFocus(item.id)}
                        aria-expanded={isActive}
                        className="group flex w-full items-start justify-between gap-4 rounded-lg px-2 -mx-2 py-1 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#183528] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F9F7F2]"
                      >
                        <div className="space-y-2">
                          <div className="flex items-baseline gap-3">
                            <span className="font-display text-base text-[#4B5850] tabular-nums">
                              {item.index}
                            </span>
                            <h3
                              className={`font-display text-2xl font-medium transition-colors duration-150 ${
                                isActive
                                  ? 'text-[#183528]'
                                  : 'text-[#34413A] group-hover:text-[#183528]'
                              }`}
                            >
                              {item.title}
                            </h3>
                          </div>
                          <p className="pl-0 text-base leading-relaxed text-[#34413A] sm:pl-9">
                            {item.summary}
                          </p>
                        </div>

                        <span
                          className={`mt-1 shrink-0 text-xs font-medium whitespace-nowrap transition-colors duration-150 ${
                            isActive ? 'text-[#183528]' : 'text-[#4B5850] group-hover:text-[#183528]'
                          }`}
                        >
                          {isActive ? 'Selecionado' : 'Ler mais'}
                        </span>
                      </button>

                      {isActive && (
                        <motion.div
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                          className="mt-4 space-y-5 pl-0 sm:pl-9"
                        >
                          <p className="text-sm leading-[1.75] text-[#4B5850] sm:text-base">
                            {item.detail}
                          </p>
                          <div className="flex flex-wrap items-center gap-4">
                            <a
                              {...getWhatsAppAnchorProps(
                                `Olá, Julia! Gostaria de agendar uma consulta com foco em ${activeItem.title}.`
                              )}
                              className="inline-flex min-h-[44px] max-w-full items-center gap-2 rounded-xl border border-[#183528] px-5 py-2.5 text-sm font-medium text-[#183528] sm:whitespace-nowrap transition-colors duration-150 hover:bg-[#183528] hover:text-[#F9F7F2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#183528]"
                            >
                              <WhatsAppIcon className="h-4 w-4 shrink-0" />
                              <span>Agendar em {activeItem.title}</span>
                              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                            </a>

                            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4B5850]">
                              <WhatsAppIcon className="h-3.5 w-3.5 shrink-0 text-[#3A5347]" />
                              <span>{CONTACT_CONFIG.whatsappNotice}</span>
                            </span>
                          </div>
                        </motion.div>
                      )}
                    </div>
                  );
                })}
            </div>
          </Reveal>

          {/* Right: Editorial still-life photography */}
          <Reveal delay={0.14} className="lg:col-span-5">
            <figure className="space-y-4">
              <div className="overflow-hidden rounded-2xl border border-[#D8CEBE] bg-[#EFEAE0] aspect-[4/3]">
                {!imageError ? (
                  <img
                    src={PRACTICE_IMAGE_PATH}
                    alt="Alimentos naturais, aveia, oleaginosas, frutas vermelhas, abacate e jarra de água sobre superfície de pedra bege com tecido verde profundo"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover object-center"
                  />
                ) : (
                  <div className="flex h-full min-h-[280px] flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#EFEAE0] to-[#E2D9C8] p-8 text-center">
                    <Sprout className="h-8 w-8 text-[#3A5347]" aria-hidden="true" />
                    <p className="font-display text-lg text-[#183528]">
                      Nutrição Clínica e Esportiva
                    </p>
                  </div>
                )}
              </div>

              <figcaption className="text-sm leading-relaxed text-[#4B5850]">
                Alimentação cotidiana e movimento em equilíbrio.
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
