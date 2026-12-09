import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  ClipboardCopy,
  FileCheck2,
  RotateCcw,
  SlidersHorizontal,
} from 'lucide-react';
import type { Audience } from '../types/landing';
import {
  buildSimulatedPeePlan,
  DEFAULT_SIMULATION_INPUT,
  formatSimulatedPlanText,
  getStageLabels,
  INTEREST_OPTIONS,
  NATURE_OPTIONS,
  SUBJECT_OPTIONS,
  SUPPORT_OPTIONS,
  type PeeSimulationInput,
  type SupportKey,
} from '../data/peeSimulatorData';
import { buildTrialFormUrl } from '../utils/links';
import { Reveal } from './MotionPrimitives';
import { SavedSimulationsPanel } from './SavedSimulationsPanel';

interface PeeSimulatorProps {
  audience: Audience;
}

export function PeeSimulator({ audience }: PeeSimulatorProps) {
  const { search } = useLocation();
  const [input, setInput] = useState<PeeSimulationInput>(
    DEFAULT_SIMULATION_INPUT
  );
  const [copied, setCopied] = useState(false);

  const plan = buildSimulatedPeePlan(input);
  const stageOptions = getStageLabels(input.nature);
  const trialFormUrl = buildTrialFormUrl(search);

  const toggleSupport = (key: SupportKey) => {
    setInput((prev) => {
      const exists = prev.supports.includes(key);
      return {
        ...prev,
        supports: exists
          ? prev.supports.filter((item) => item !== key)
          : [...prev.supports, key],
      };
    });
  };

  const handleReset = () => {
    setInput(DEFAULT_SIMULATION_INPUT);
    setCopied(false);
  };

  const handleCopySummary = async () => {
    const text = formatSimulatedPlanText(plan);
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  const sectionHeading =
    audience === 'professores'
      ? 'Simule um Plano Educacional Especializado (PAEE + PEI)'
      : 'Simule o Plano Educacional Especializado em ponte com a escola';

  const sectionSubtitle =
    audience === 'professores'
      ? 'Combine interesse, habilidade da BNCC, etapa do período e apoios metodológicos para ver como a tecnologia assistiva organiza a acessibilidade e o registro em tempo real.'
      : 'Ajuste o interesse, a área curricular e a etapa do período para visualizar como as atividades entre sessões conversam com o documento escolar.';

  const ctaLabel =
    audience === 'professores'
      ? 'Testar gratuitamente (estudantes)'
      : 'Testar gratuitamente (atendidos)';

  return (
    <section
      id="simulador-pee"
      aria-labelledby="simulador-pee-heading"
      className="scroll-mt-32 border-b border-slate-200/80 bg-white px-4 py-16 sm:px-6 sm:py-22 lg:px-8 xl:scroll-mt-24"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold text-[#B83B0B]">
            Simulador interativo · Sem cadastro e sem dados pessoais
          </p>
          <h2
            id="simulador-pee-heading"
            className="mt-1.5 text-2xl font-bold tracking-tight text-[#14294B] sm:text-3xl lg:text-4xl"
          >
            {sectionHeading}
          </h2>
          <p className="mt-3 text-base text-[#4B5563] sm:text-lg">
            {sectionSubtitle}
          </p>
        </Reveal>

        <Reveal delay={80} className="mt-10">
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
            {/* Controls Column */}
            <div className="rounded-2xl border border-slate-200 bg-[#F7F8FA] p-5 sm:p-6 lg:col-span-5">
              <div className="flex items-center justify-between gap-3 border-b border-slate-200 pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#14294B] text-white">
                    <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-[#14294B]">
                      Parâmetros da simulação
                    </h3>
                    <p className="text-xs text-[#4B5563]">
                      Somente cenários fictícios ilustrativos
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-[#14294B] transition-colors hover:bg-slate-50"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Restaurar</span>
                </button>
              </div>

              <div className="mt-5 space-y-6">
                {/* 1. Natureza do AEE */}
                <fieldset>
                  <legend className="text-sm font-bold text-[#14294B]">
                    1. Natureza do AEE
                  </legend>
                  <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {NATURE_OPTIONS.map((option) => {
                      const active = input.nature === option.id;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() =>
                            setInput((prev) => ({ ...prev, nature: option.id }))
                          }
                          className={`flex min-h-[56px] cursor-pointer flex-col items-start justify-center rounded-xl border px-3.5 py-2.5 text-left transition-all duration-150 ${
                            active
                              ? 'border-[#14294B] bg-[#14294B] text-white shadow-xs'
                              : 'border-slate-200 bg-white text-[#1F2937] hover:border-[#14294B]/40'
                          }`}
                        >
                          <span className="text-sm font-bold leading-snug">
                            {option.label}
                          </span>
                          <span
                            className={`mt-0.5 text-xs leading-snug ${
                              active ? 'text-slate-200' : 'text-[#4B5563]'
                            }`}
                          >
                            {option.shortNote}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                {/* 2. Interesse / Área de interesse */}
                <fieldset>
                  <legend className="text-sm font-bold text-[#14294B]">
                    2.{' '}
                    {input.nature === 'suplementar'
                      ? 'Área de interesse dominante'
                      : 'Interesse (porta de entrada)'}
                  </legend>
                  <div className="mt-2.5 grid grid-cols-2 gap-2">
                    {INTEREST_OPTIONS.map((option) => {
                      const active = input.interest === option.id;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() =>
                            setInput((prev) => ({
                              ...prev,
                              interest: option.id,
                            }))
                          }
                          className={`flex min-h-[54px] cursor-pointer flex-col items-start justify-center rounded-xl border px-3.5 py-2 text-left transition-all duration-150 ${
                            active
                              ? 'border-[#D9480F] bg-[#FFF7F3] text-[#14294B] ring-1 ring-[#D9480F]'
                              : 'border-slate-200 bg-white text-[#1F2937] hover:border-[#14294B]/40'
                          }`}
                        >
                          <span className="text-sm font-bold leading-tight">
                            {option.label}
                          </span>
                          <span className="mt-0.5 text-xs text-[#4B5563]">
                            {option.archetype}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                {/* 3. Área curricular BNCC */}
                <fieldset>
                  <legend className="text-sm font-bold text-[#14294B]">
                    3. Área curricular (BNCC)
                  </legend>
                  <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
                    {SUBJECT_OPTIONS.map((option) => {
                      const active = input.subject === option.id;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() =>
                            setInput((prev) => ({
                              ...prev,
                              subject: option.id,
                            }))
                          }
                          className={`inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-xl border px-3 py-2 text-center text-sm font-semibold transition-all duration-150 ${
                            active
                              ? 'border-[#14294B] bg-[#14294B] text-white shadow-xs'
                              : 'border-slate-200 bg-white text-[#1F2937] hover:border-[#14294B]/40'
                          }`}
                        >
                          {option.label}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                {/* 4. Etapa do período */}
                <fieldset>
                  <legend className="text-sm font-bold text-[#14294B]">
                    4. Etapa do período (2 a 3 sessões/semana)
                  </legend>
                  <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
                    {stageOptions.map((option) => {
                      const active = input.stage === option.stage;
                      return (
                        <button
                          key={option.stage}
                          type="button"
                          aria-pressed={active}
                          onClick={() =>
                            setInput((prev) => ({
                              ...prev,
                              stage: option.stage,
                            }))
                          }
                          className={`flex min-h-[54px] cursor-pointer flex-col items-start justify-center rounded-xl border px-3 py-2 text-left transition-all duration-150 sm:items-center sm:text-center ${
                            active
                              ? 'border-[#D9480F] bg-[#D9480F] text-white shadow-xs'
                              : 'border-slate-200 bg-white text-[#1F2937] hover:border-[#14294B]/40'
                          }`}
                        >
                          <span className="text-sm font-bold leading-tight">
                            {option.title}
                          </span>
                          <span
                            className={`mt-0.5 text-[11px] leading-tight font-medium ${
                              active ? 'text-orange-50' : 'text-[#4B5563]'
                            }`}
                          >
                            {option.ratio}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                {/* 5. Apoios metodológicos */}
                <fieldset>
                  <legend className="text-sm font-bold text-[#14294B]">
                    5. Medidas de acessibilidade metodológica
                  </legend>
                  <div className="mt-2.5 space-y-2">
                    {SUPPORT_OPTIONS.map((option) => {
                      const checked = input.supports.includes(option.id);
                      return (
                        <label
                          key={option.id}
                          className={`flex min-h-[44px] cursor-pointer items-center gap-3 rounded-xl border px-3.5 py-2.5 text-sm transition-colors ${
                            checked
                              ? 'border-[#14294B]/35 bg-white text-[#14294B]'
                              : 'border-slate-200 bg-white/70 text-[#4B5563] hover:bg-white'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleSupport(option.id)}
                            className="h-4 w-4 shrink-0 rounded border-slate-300 accent-[#D9480F]"
                          />
                          <span className="font-medium leading-snug">
                            {option.label}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>
              </div>
            </div>

            {/* Live Simulated Document Preview Column */}
            <div
              aria-live="polite"
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md lg:col-span-7"
            >
              {/* Navy Document Header */}
              <div className="bg-[#14294B] px-5 py-5 text-white sm:px-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-orange-300">
                    {plan.docHeaderLabel}
                  </p>
                  <span className="rounded-md border border-white/20 bg-white/10 px-2.5 py-0.5 text-xs font-semibold text-white">
                    {plan.natureLabel}
                  </span>
                </div>

                <div className="mt-2 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="flex items-center gap-2 text-lg font-extrabold tracking-tight text-white sm:text-xl">
                    <FileCheck2
                      className="h-5 w-5 shrink-0 text-[#FDBA74]"
                      aria-hidden="true"
                    />
                    <span>{plan.docTitle}</span>
                  </h3>
                  <span className="text-sm font-semibold text-slate-200">
                    {plan.studentLabel}
                  </span>
                </div>

                <p className="mt-2 text-xs leading-relaxed text-slate-200 sm:text-sm">
                  {plan.natureExplanation}
                </p>

                <div className="mt-3.5 grid grid-cols-1 gap-2 border-t border-white/15 pt-3.5 text-xs text-slate-100 sm:grid-cols-3">
                  <div>
                    <span className="block text-slate-300">
                      {plan.interestTermTitle}
                    </span>
                    <strong className="font-bold text-white">
                      {plan.interestLabel} ({plan.archetypeLabel})
                    </strong>
                  </div>
                  <div>
                    <span className="block text-slate-300">
                      Habilidade BNCC
                    </span>
                    <strong className="font-bold text-white">
                      {plan.subjectLabel} · {plan.bnccCode}
                    </strong>
                  </div>
                  <div>
                    <span className="block text-slate-300">Etapa simulada</span>
                    <strong className="font-bold text-white">
                      {plan.stageLabel} · {plan.ratioLabel}
                    </strong>
                  </div>
                </div>
              </div>

              {/* Document Body */}
              <div className="space-y-5 p-5 sm:p-6">
                {/* Art. 10: Objetivo + Apoios */}
                <div className="rounded-xl border border-slate-200 bg-[#F7F8FA] p-4">
                  <p className="text-xs font-bold tracking-wide text-[#14294B] uppercase">
                    Art. 10 · Objetivo curricular e acessibilidade metodológica
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#1F2937] sm:text-[15px]">
                    <strong className="font-semibold text-[#14294B]">
                      {plan.bnccCode}:
                    </strong>{' '}
                    {plan.bnccObjective}
                  </p>
                  <ul className="mt-3 space-y-1.5 border-t border-slate-200/80 pt-3">
                    {plan.activeSupports.map((support) => (
                      <li
                        key={support}
                        className="flex items-start gap-2 text-xs leading-relaxed text-[#374151] sm:text-sm"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#D9480F]"
                          aria-hidden="true"
                        />
                        <span>{support}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* DUA Classroom + Neutral Transfer Mission */}
                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  <div className="rounded-xl border border-slate-200 bg-white p-4">
                    <p className="text-xs font-bold text-[#14294B]">
                      {plan.classroomActivityTitle}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#1F2937]">
                      {plan.classroomActivityPrompt}
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#D9480F]/30 bg-[#FFF7F3] p-4">
                    <p className="text-xs font-bold text-[#B83B0B]">
                      {plan.transferMissionTitle}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#1F2937]">
                      {plan.transferMissionPrompt}
                    </p>
                  </div>
                </div>

                {/* Art. 11: Monitoramento ilustrativo */}
                <div className="rounded-xl border border-slate-200 bg-white p-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="text-xs font-bold tracking-wide text-[#14294B] uppercase">
                      Art. 11 · Monitoramento ilustrativo do período
                    </p>
                    <span className="text-xs font-medium text-[#4B5563]">
                      {plan.cadenceLabel}
                    </span>
                  </div>

                  <div className="mt-4 space-y-3">
                    {plan.metrics.map((metric) => (
                      <div key={metric.id}>
                        <div className="mb-1 flex items-center justify-between gap-2 text-xs sm:text-sm">
                          <span
                            className={
                              metric.accent
                                ? 'font-semibold text-[#B83B0B]'
                                : 'font-medium text-[#1F2937]'
                            }
                          >
                            {metric.label}
                          </span>
                          <span
                            className={`font-bold tabular-nums ${
                              metric.accent
                                ? 'text-[#B83B0B]'
                                : 'text-[#14294B]'
                            }`}
                          >
                            {metric.value}%
                          </span>
                        </div>
                        <div
                          className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100"
                          role="img"
                          aria-label={`${metric.label}: ${metric.value}%`}
                        >
                          <div
                            className={`h-full rounded-full transition-[width] duration-500 ease-out ${
                              metric.accent ? 'bg-[#D9480F]' : 'bg-[#14294B]'
                            }`}
                            style={{ width: `${metric.value}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 space-y-2 border-t border-slate-100 pt-3.5 text-xs leading-relaxed text-[#374151] sm:text-sm">
                    <p>
                      <strong className="font-semibold text-[#14294B]">
                        Leitura do processo:
                      </strong>{' '}
                      {plan.professionalSignal}
                    </p>
                    <p>
                      <strong className="font-semibold text-[#14294B]">
                        Devolutiva e ciência da família:
                      </strong>{' '}
                      {plan.familyFeedbackNote}
                    </p>
                  </div>
                </div>

                {/* Disclaimer + Actions */}
                <div className="border-t border-slate-200 pt-4">
                  <p className="text-xs leading-relaxed text-[#4B5563]">
                    {plan.disclaimer}
                  </p>

                  <div className="mt-4 flex flex-col items-stretch justify-between gap-3 sm:flex-row sm:items-center">
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-slate-300 bg-[#F7F8FA] px-4 py-2.5 text-sm font-semibold text-[#14294B] transition-colors hover:border-[#14294B] hover:bg-white"
                    >
                      {copied ? (
                        <>
                          <Check
                            className="h-4 w-4 text-emerald-700"
                            aria-hidden="true"
                          />
                          <span className="text-emerald-800">
                            Resumo copiado
                          </span>
                        </>
                      ) : (
                        <>
                          <ClipboardCopy
                            className="h-4 w-4"
                            aria-hidden="true"
                          />
                          <span>Copiar resumo</span>
                        </>
                      )}
                    </button>

                    <a
                      href={trialFormUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#D9480F] px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#BF3D0B] hover:shadow-sm"
                    >
                      <span>{ctaLabel}</span>
                      <ArrowRight
                        className="h-4 w-4 shrink-0"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <SavedSimulationsPanel
            currentInput={input}
            onLoadSimulation={(loaded) => {
              setInput(loaded);
              setCopied(false);
            }}
          />
        </Reveal>
      </div>
    </section>
  );
}
