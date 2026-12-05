import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { CONTACT_CONFIG, getWhatsAppAnchorProps } from '../config/contact';
import { Reveal } from './Reveal';
import { WhatsAppIcon } from './WhatsAppIcon';

const OTHER_OPTION_VALUE = '__other__';

interface QuestionStep {
  id: 'goal' | 'routine' | 'protocol' | 'modality';
  shortLabel: string;
  label: string;
  options: string[];
  otherLabel: string;
  otherPlaceholder: string;
}

const QUESTION_STEPS: QuestionStep[] = [
  {
    id: 'goal',
    shortLabel: 'Objetivo',
    label: 'Qual é o seu objetivo principal neste momento?',
    options: [
      'Saúde e equilíbrio alimentar (Nutrição Clínica)',
      'Rendimento e suporte aos treinos (Nutrição Esportiva)',
      'Organizar a rotina e melhorar hábitos alimentares',
      'Acompanhamento completo (Clínica + Esportiva)',
    ],
    otherLabel: 'Outro objetivo (escrever)',
    otherPlaceholder: 'Escreva brevemente qual é o seu objetivo...',
  },
  {
    id: 'routine',
    shortLabel: 'Rotina',
    label: 'Como é sua rotina de atividade física hoje?',
    options: [
      'Pratico treinos ou esportes com regularidade',
      'Estou começando ou retomando aos poucos',
      'No momento não pratico atividade física',
    ],
    otherLabel: 'Outra rotina (escrever)',
    otherPlaceholder: 'Conte como funciona sua rotina atual...',
  },
  {
    id: 'protocol',
    shortLabel: 'Protocolo',
    label: 'Qual protocolo faz mais sentido para você agora?',
    options: [
      'Inicial — Protocolo Essencial (R$ 250)',
      'Intermediário — Protocolo Constância (R$ 480)',
      'Avançado — Protocolo Performance & Saúde (R$ 790)',
      'Ainda não sei, quero orientação antes de escolher',
    ],
    otherLabel: 'Outra preferência (escrever)',
    otherPlaceholder: 'Escreva sua dúvida ou preferência de protocolo...',
  },
  {
    id: 'modality',
    shortLabel: 'Atendimento',
    label: 'Como prefere realizar o seu atendimento?',
    options: [
      'Presencial em Paulista',
      'Presencial em Olinda',
      'Presencial em Recife',
      'Atendimento on-line',
    ],
    otherLabel: 'Outra opção (escrever)',
    otherPlaceholder: 'Informe sua preferência de local ou formato...',
  },
];

const TOTAL_STEPS = QUESTION_STEPS.length + 1; // 4 perguntas + etapa final de envio

type QuestionId = QuestionStep['id'];
type AnswersState = Record<QuestionId, string>;
type OtherTextsState = Record<QuestionId, string>;

export function IntakeFormSection() {
  const [currentStep, setCurrentStep] = useState(0);
  const [patientName, setPatientName] = useState('');
  const [answers, setAnswers] = useState<AnswersState>({
    goal: '',
    routine: '',
    protocol: '',
    modality: '',
  });
  const [otherTexts, setOtherTexts] = useState<OtherTextsState>({
    goal: '',
    routine: '',
    protocol: '',
    modality: '',
  });
  const [extraNotes, setExtraNotes] = useState('');
  const [stepError, setStepError] = useState('');

  const advanceTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (advanceTimerRef.current !== null) {
        window.clearTimeout(advanceTimerRef.current);
      }
    };
  }, []);

  const isFinalStep = currentStep === QUESTION_STEPS.length;
  const activeQuestion = !isFinalStep ? QUESTION_STEPS[currentStep] : null;

  const resolveAnswer = (questionId: QuestionId): string => {
    const selected = answers[questionId];
    if (!selected) return '';
    if (selected === OTHER_OPTION_VALUE) {
      return otherTexts[questionId].trim();
    }
    return selected;
  };

  const handleSelectOption = (questionId: QuestionId, value: string) => {
    if (advanceTimerRef.current !== null) {
      window.clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }

    setAnswers((prev) => ({ ...prev, [questionId]: value }));
    setStepError('');

    if (value !== OTHER_OPTION_VALUE) {
      advanceTimerRef.current = window.setTimeout(() => {
        setCurrentStep((prev) => Math.min(prev + 1, TOTAL_STEPS - 1));
      }, 180);
    }
  };

  const handleOtherTextChange = (questionId: QuestionId, value: string) => {
    setOtherTexts((prev) => ({ ...prev, [questionId]: value }));
    setStepError('');
  };

  const handleNextStep = () => {
    if (!activeQuestion) return;

    const selected = answers[activeQuestion.id];
    if (!selected) {
      setStepError('Escolha uma das opções acima para avançar.');
      return;
    }

    if (selected === OTHER_OPTION_VALUE && !otherTexts[activeQuestion.id].trim()) {
      setStepError('Escreva sua resposta no campo acima para avançar.');
      return;
    }

    setStepError('');
    setCurrentStep((prev) => Math.min(prev + 1, TOTAL_STEPS - 1));
  };

  const handlePrevStep = () => {
    if (advanceTimerRef.current !== null) {
      window.clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }
    setStepError('');
    setCurrentStep((prev) => Math.max(prev - 1, 0));
  };

  const handleRestart = () => {
    setStepError('');
    setCurrentStep(0);
  };

  const buildPersonalizedMessage = (): string => {
    const lines = [
      'Olá, Julia! Preenchi a pré-avaliação no seu site e gostaria de agendar minha consulta.',
      '',
      '*Resumo das minhas respostas:*',
    ];

    if (patientName.trim()) {
      lines.push(`• *Nome:* ${patientName.trim()}`);
    }

    for (const question of QUESTION_STEPS) {
      const answer = resolveAnswer(question.id);
      if (answer) {
        const prefix =
          answers[question.id] === OTHER_OPTION_VALUE ? 'Outra opção — ' : '';
        lines.push(`• *${question.shortLabel}:* ${prefix}${answer}`);
      }
    }

    if (extraNotes.trim()) {
      lines.push(`• *Observações adicionais:* ${extraNotes.trim()}`);
    }

    return lines.join('\n');
  };

  const progressPercent = ((currentStep + 1) / TOTAL_STEPS) * 100;

  return (
    <section
      id="avaliacao"
      className="section-bg-intake pt-32 pb-20 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-32"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Left editorial intro */}
          <Reveal className="lg:col-span-5">
            <p className="text-sm font-medium text-[#3A5347]">Pré-avaliação</p>
            <h2 className="mt-4 font-display text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.12] tracking-[-0.015em] text-[#183528]">
              Conte um pouco sobre o seu momento
            </h2>
            <p className="mt-5 text-base leading-[1.7] text-[#34413A] sm:text-lg">
              Responda por etapas, de forma rápida. Ao concluir, todas as suas respostas vão
              organizadas diretamente para o WhatsApp da nutricionista Julia Oliveira.
            </p>
            <p className="mt-5 text-sm leading-relaxed text-[#4B5850]">
              Se nenhuma alternativa descrever exatamente o que você procura, selecione a opção
              para escrever com suas próprias palavras.
            </p>
          </Reveal>

          {/* Right compact step-by-step wizard */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="rounded-2xl border border-[#D8CEBE] bg-[#F2EDE3]/65 p-5 sm:p-8 lg:p-9">
              {/* Step counter & slim progress bar */}
              <div className="flex items-center justify-between gap-4">
                <p className="text-xs font-semibold tracking-wide text-[#3A5347] tabular-nums">
                  Etapa {currentStep + 1} de {TOTAL_STEPS}
                </p>
                {currentStep > 0 && (
                  <button
                    type="button"
                    onClick={handleRestart}
                    className="text-xs font-medium text-[#4B5850] underline decoration-[#C6B89E] underline-offset-4 transition-colors hover:text-[#183528] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#183528] rounded-sm"
                  >
                    Recomeçar
                  </button>
                )}
              </div>

              <div
                aria-hidden="true"
                className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#D8CEBE]/75"
              >
                <div
                  className="h-full rounded-full bg-[#183528] transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>

              {/* Animated single-step stage */}
              <div className="mt-7">
                <AnimatePresence mode="wait">
                  {activeQuestion ? (
                    <motion.div
                      key={activeQuestion.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <fieldset>
                        <legend className="font-display text-xl font-medium leading-snug text-[#183528] sm:text-2xl">
                          {activeQuestion.label}
                        </legend>

                        <div className="mt-5 grid grid-cols-1 gap-2.5">
                          {activeQuestion.options.map((option) => {
                            const isChecked = answers[activeQuestion.id] === option;
                            return (
                              <button
                                key={option}
                                type="button"
                                aria-pressed={isChecked}
                                onClick={() => handleSelectOption(activeQuestion.id, option)}
                                className={`flex min-h-[48px] w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-sm leading-snug transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#183528] ${
                                  isChecked
                                    ? 'border-[#183528] bg-[#183528] font-medium text-[#F9F7F2]'
                                    : 'border-[#D8CEBE] bg-[#F9F7F2] text-[#34413A] hover:border-[#183528]/50 hover:text-[#183528]'
                                }`}
                              >
                                <span>{option}</span>
                                {isChecked && (
                                  <Check
                                    className="h-4 w-4 shrink-0 text-[#EFEAE0]"
                                    aria-hidden="true"
                                  />
                                )}
                              </button>
                            );
                          })}

                          {/* Other option */}
                          <button
                            type="button"
                            aria-pressed={answers[activeQuestion.id] === OTHER_OPTION_VALUE}
                            onClick={() =>
                              handleSelectOption(activeQuestion.id, OTHER_OPTION_VALUE)
                            }
                            className={`flex min-h-[48px] w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-sm leading-snug transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#183528] ${
                              answers[activeQuestion.id] === OTHER_OPTION_VALUE
                                ? 'border-[#183528] bg-[#183528] font-medium text-[#F9F7F2]'
                                : 'border-dashed border-[#B9AD98] bg-[#F9F7F2]/80 text-[#34413A] hover:border-[#183528] hover:text-[#183528]'
                            }`}
                          >
                            <span>{activeQuestion.otherLabel}</span>
                            {answers[activeQuestion.id] === OTHER_OPTION_VALUE && (
                              <Check
                                className="h-4 w-4 shrink-0 text-[#EFEAE0]"
                                aria-hidden="true"
                              />
                            )}
                          </button>
                        </div>

                        {answers[activeQuestion.id] === OTHER_OPTION_VALUE && (
                          <div className="mt-3">
                            <label htmlFor={`other-${activeQuestion.id}`} className="sr-only">
                              {activeQuestion.otherLabel}
                            </label>
                            <input
                              id={`other-${activeQuestion.id}`}
                              type="text"
                              value={otherTexts[activeQuestion.id]}
                              onChange={(e) =>
                                handleOtherTextChange(activeQuestion.id, e.target.value)
                              }
                              onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                  e.preventDefault();
                                  handleNextStep();
                                }
                              }}
                              placeholder={activeQuestion.otherPlaceholder}
                              className="w-full rounded-xl border border-[#183528] bg-[#F9F7F2] px-4 py-3 text-base text-[#183528] placeholder:text-[#4B5850]/75 focus:outline-none focus:ring-2 focus:ring-[#183528]/25"
                            />
                          </div>
                        )}
                      </fieldset>

                      {stepError && (
                        <p
                          role="alert"
                          className="mt-4 rounded-xl border border-[#8E3B2E]/30 bg-[#8E3B2E]/10 px-4 py-2.5 text-sm font-medium text-[#6D281D]"
                        >
                          {stepError}
                        </p>
                      )}

                      {/* Step navigation buttons */}
                      <div className="mt-7 flex items-center justify-between gap-3 border-t border-[#D8CEBE] pt-5">
                        <button
                          type="button"
                          onClick={handlePrevStep}
                          disabled={currentStep === 0}
                          className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#183528] ${
                            currentStep === 0
                              ? 'pointer-events-none opacity-0'
                              : 'border border-[#D8CEBE] bg-[#F9F7F2] text-[#34413A] hover:border-[#183528] hover:text-[#183528]'
                          }`}
                        >
                          <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>Voltar</span>
                        </button>

                        <button
                          type="button"
                          onClick={handleNextStep}
                          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#183528] px-5 py-2.5 text-sm font-semibold text-[#F9F7F2] transition-colors hover:bg-[#11261D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#183528] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F2EDE3]"
                        >
                          <span>Próxima etapa</span>
                          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                        </button>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="final-step"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      className="space-y-5"
                    >
                      <div>
                        <h3 className="font-display text-xl font-medium leading-snug text-[#183528] sm:text-2xl">
                          Tudo pronto para enviar suas respostas
                        </h3>
                        <p className="mt-1.5 text-sm text-[#4B5850]">
                          Se desejar, informe seu nome e alguma observação antes de abrir o WhatsApp.
                        </p>
                      </div>

                      {/* Compact summary */}
                      <dl className="divide-y divide-[#D8CEBE] rounded-xl border border-[#D8CEBE] bg-[#F9F7F2] px-4 py-1 text-sm">
                        {QUESTION_STEPS.map((q, idx) => (
                          <div
                            key={q.id}
                            className="flex flex-col gap-0.5 py-2.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                          >
                            <dt className="text-xs font-medium text-[#4B5850] shrink-0">
                              <button
                                type="button"
                                onClick={() => setCurrentStep(idx)}
                                className="underline decoration-[#D8CEBE] underline-offset-2 hover:text-[#183528]"
                              >
                                {q.shortLabel}
                              </button>
                            </dt>
                            <dd className="font-medium text-[#183528] sm:text-right">
                              {resolveAnswer(q.id)}
                            </dd>
                          </div>
                        ))}
                      </dl>

                      <div>
                        <label
                          htmlFor="intake-name"
                          className="block text-sm font-semibold text-[#183528]"
                        >
                          Seu nome <span className="font-normal text-[#4B5850]">(opcional)</span>
                        </label>
                        <input
                          id="intake-name"
                          type="text"
                          value={patientName}
                          onChange={(e) => setPatientName(e.target.value)}
                          placeholder="Como podemos te chamar?"
                          className="mt-2 w-full rounded-xl border border-[#D8CEBE] bg-[#F9F7F2] px-4 py-3 text-base text-[#183528] placeholder:text-[#4B5850]/70 focus:border-[#183528] focus:outline-none focus:ring-2 focus:ring-[#183528]/20"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="intake-notes"
                          className="block text-sm font-semibold text-[#183528]"
                        >
                          Observações adicionais{' '}
                          <span className="font-normal text-[#4B5850]">(opcional)</span>
                        </label>
                        <textarea
                          id="intake-notes"
                          rows={2}
                          value={extraNotes}
                          onChange={(e) => setExtraNotes(e.target.value)}
                          placeholder="Alguma dúvida, preferência de horário ou informação complementar..."
                          className="mt-2 w-full rounded-xl border border-[#D8CEBE] bg-[#F9F7F2] px-4 py-3 text-base text-[#183528] placeholder:text-[#4B5850]/70 focus:border-[#183528] focus:outline-none focus:ring-2 focus:ring-[#183528]/20"
                        />
                      </div>

                      <div className="flex flex-col-reverse gap-3 border-t border-[#D8CEBE] pt-5 sm:flex-row sm:items-center sm:justify-between">
                        <button
                          type="button"
                          onClick={handlePrevStep}
                          className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[#D8CEBE] bg-[#F9F7F2] px-4 py-2.5 text-sm font-medium text-[#34413A] transition-colors hover:border-[#183528] hover:text-[#183528] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#183528]"
                        >
                          <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>Voltar</span>
                        </button>

                        <a
                          {...getWhatsAppAnchorProps(buildPersonalizedMessage())}
                          className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl bg-[#183528] px-6 py-3 text-center text-sm font-semibold text-[#F9F7F2] transition-colors duration-150 hover:bg-[#11261D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#183528] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F2EDE3]"
                        >
                          <WhatsAppIcon className="h-4 w-4 shrink-0" />
                          <span>Enviar respostas pelo WhatsApp</span>
                          <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                        </a>
                      </div>

                      <p className="flex items-center justify-center gap-2 text-xs font-medium text-[#4B5850]">
                        <WhatsAppIcon className="h-3.5 w-3.5 shrink-0 text-[#3A5347]" />
                        <span>{CONTACT_CONFIG.whatsappNotice} com suas respostas organizadas</span>
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
