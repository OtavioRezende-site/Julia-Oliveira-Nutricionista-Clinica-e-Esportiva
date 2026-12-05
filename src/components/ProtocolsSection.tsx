import { useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { getWhatsAppAnchorProps } from '../config/contact';
import { Reveal } from './Reveal';
import { WhatsAppIcon } from './WhatsAppIcon';

type TierId = 'inicial' | 'intermediario' | 'avancado';

interface ProtocolItem {
  id: TierId;
  index: string;
  tierLabel: string;
  name: string;
  price: string;
  triageLabel: string;
  triageHint: string;
  description: string;
  highlights: string[];
  ctaLabel: string;
  whatsappMessage: string;
}

const PROTOCOLS: ProtocolItem[] = [
  {
    id: 'inicial',
    index: '01.',
    tierLabel: 'Inicial',
    name: 'Protocolo Essencial',
    price: 'R$ 250',
    triageLabel: 'Estou começando agora',
    triageHint: 'Quero organizar minha alimentação do zero',
    description:
      'Ponto de partida para entender suas necessidades atuais e sair com um direcionamento alimentar possível para a sua rotina.',
    highlights: [
      'Consulta de avaliação clínica ou esportiva',
      'Plano alimentar personalizado para o dia a dia',
      'Orientações práticas para compras e refeições',
    ],
    ctaLabel: 'Quero o Protocolo Inicial',
    whatsappMessage:
      'Olá, Julia! Fiz a triagem no site e tenho interesse no Protocolo Essencial (Inicial — R$ 250). Gostaria de saber os horários disponíveis.',
  },
  {
    id: 'intermediario',
    index: '02.',
    tierLabel: 'Intermediário',
    name: 'Protocolo Constância',
    price: 'R$ 480',
    triageLabel: 'Busco constância',
    triageHint: 'Quero acompanhar minha evolução e ajustar o plano',
    description:
      'Indicado para quem deseja acompanhar o progresso nas semanas seguintes, adaptar a alimentação aos treinos e consolidar hábitos.',
    highlights: [
      'Consulta inicial e retorno programado para ajustes',
      'Adaptação do plano conforme sua evolução',
      'Canal aberto para dúvidas pontuais entre encontros',
    ],
    ctaLabel: 'Quero o Protocolo Intermediário',
    whatsappMessage:
      'Olá, Julia! Fiz a triagem no site e tenho interesse no Protocolo Constância (Intermediário — R$ 480). Gostaria de mais detalhes para agendar.',
  },
  {
    id: 'avancado',
    index: '03.',
    tierLabel: 'Avançado',
    name: 'Protocolo Performance & Saúde',
    price: 'R$ 790',
    triageLabel: 'Foco completo',
    triageHint: 'Quero acompanhamento próximo para saúde e rendimento',
    description:
      'Ciclo estendido e próximo para integrar saúde clínica, rotina esportiva e ajustes frequentes com foco contínuo no seu objetivo.',
    highlights: [
      'Ciclo completo com encontros periódicos de revisão',
      'Ajustes estratégicos contínuos para saúde e treinos',
      'Acompanhamento próximo durante todo o ciclo',
    ],
    ctaLabel: 'Quero o Protocolo Avançado',
    whatsappMessage:
      'Olá, Julia! Fiz a triagem no site e tenho interesse no Protocolo Performance & Saúde (Avançado — R$ 790). Como faço para agendar?',
  },
];

export function ProtocolsSection() {
  const [selectedTier, setSelectedTier] = useState<TierId>('intermediario');

  return (
    <section
      id="protocolos"
      className="section-bg-protocols pt-28 pb-20 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-32"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <Reveal>
          {/* Header + Triagem rápida */}
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <p className="text-sm font-medium text-[#3A5347]">Triagem e protocolos</p>
              <h2 className="mt-4 font-display text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.12] tracking-[-0.015em] text-[#183528]">
                Escolha o protocolo ideal para o seu momento
              </h2>
              <p className="mt-5 text-base leading-[1.7] text-[#34413A] sm:text-lg">
                Selecione abaixo o que melhor descreve sua busca atual para destacar a opção mais
                alinhada ao seu objetivo.
              </p>
            </div>

            {/* Triagem selector */}
            <div className="lg:col-span-6">
              <p className="mb-3 text-xs font-medium tracking-wide text-[#4B5850]">
                Qual é o seu momento hoje?
              </p>
              <div
                role="tablist"
                aria-label="Triagem de protocolo por momento atual"
                className="grid grid-cols-1 gap-2 rounded-2xl border border-[#D8CEBE] bg-[#F9F7F2] p-1.5 sm:grid-cols-3"
              >
                {PROTOCOLS.map((protocol) => {
                  const isSelected = selectedTier === protocol.id;
                  return (
                    <button
                      key={protocol.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setSelectedTier(protocol.id)}
                      className={`flex min-h-[48px] flex-col items-start justify-center rounded-xl px-3.5 py-2.5 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#183528] ${
                        isSelected
                          ? 'bg-[#183528] text-[#F9F7F2]'
                          : 'text-[#34413A] hover:bg-[#EFEAE0] hover:text-[#183528]'
                      }`}
                    >
                      <span className="text-xs font-semibold leading-tight">
                        {protocol.triageLabel}
                      </span>
                      <span
                        className={`mt-1 text-[11px] leading-snug ${
                          isSelected ? 'text-[#DFD6C7]' : 'text-[#4B5850]'
                        }`}
                      >
                        {protocol.tierLabel}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>

        {/* 3 Protocols Grid */}
        <div className="mt-12 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3 lg:gap-7">
          {PROTOCOLS.map((protocol, index) => {
            const isHighlighted = selectedTier === protocol.id;

            return (
              <Reveal key={protocol.id} delay={index * 0.08} amount={0.12} className="h-full">
                <article
                  className={`flex h-full flex-col justify-between rounded-2xl border p-7 transition-colors duration-200 sm:p-8 ${
                    isHighlighted
                      ? 'border-[#183528] bg-[#183528] text-[#F9F7F2]'
                      : 'border-[#D8CEBE] bg-[#F9F7F2] text-[#183528]'
                  }`}
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-3">
                      <p
                        className={`text-xs font-medium tracking-wide ${
                          isHighlighted ? 'text-[#D8CEBE]' : 'text-[#4B5850]'
                        }`}
                      >
                        {protocol.index} {protocol.tierLabel}
                      </p>

                      {isHighlighted && (
                        <span className="text-xs font-medium text-[#EFEAE0]">
                          Indicado na triagem
                        </span>
                      )}
                    </div>

                    <h3 className="mt-3 font-display text-2xl font-medium leading-snug">
                      {protocol.name}
                    </h3>

                    <p className="mt-4 font-display text-3xl font-medium tracking-tight tabular-nums">
                      {protocol.price}
                    </p>

                    <p
                      className={`mt-4 text-sm leading-[1.7] sm:text-base ${
                        isHighlighted ? 'text-[#E6DDD0]' : 'text-[#34413A]'
                      }`}
                    >
                      {protocol.description}
                    </p>

                    <ul
                      className={`mt-6 divide-y border-t text-sm ${
                        isHighlighted
                          ? 'divide-[#F9F7F2]/15 border-[#F9F7F2]/15 text-[#EFEAE0]'
                          : 'divide-[#D8CEBE] border-[#D8CEBE] text-[#34413A]'
                      }`}
                    >
                      {protocol.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 py-3">
                          <Check
                            className={`mt-0.5 h-4 w-4 shrink-0 ${
                              isHighlighted ? 'text-[#D8CEBE]' : 'text-[#3A5347]'
                            }`}
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 space-y-2.5">
                    <a
                      {...getWhatsAppAnchorProps(protocol.whatsappMessage)}
                      className={`inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-center text-sm font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 ${
                        isHighlighted
                          ? 'bg-[#EFEAE0] text-[#183528] hover:bg-[#F9F7F2] focus-visible:ring-[#F9F7F2]'
                          : 'bg-[#183528] text-[#F9F7F2] hover:bg-[#11261D] focus-visible:ring-[#183528]'
                      }`}
                    >
                      <WhatsAppIcon className="h-4 w-4 shrink-0" />
                      <span>{protocol.ctaLabel}</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.12}>
          <p className="mt-8 text-xs leading-relaxed text-[#4B5850] sm:text-sm">
            Os valores e o formato ideal podem ser alinhados diretamente pelo WhatsApp antes da
            confirmação do seu horário.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
