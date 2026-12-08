import { useState } from 'react';
import { ArrowRight, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import {
  DEMO_NOTE,
  DEMO_TABS,
  evaluateDemoAnswer,
} from '../data/demoData';
import { Reveal } from './MotionPrimitives';

export function InterestDemo() {
  const [activeTabId, setActiveTabId] = useState<string>(DEMO_TABS[0].id);
  const [selectedByTab, setSelectedByTab] = useState<Record<string, string>>(
    {}
  );

  const activeTab =
    DEMO_TABS.find((tab) => tab.id === activeTabId) ?? DEMO_TABS[0];
  const selectedOptionId = selectedByTab[activeTab.id] ?? null;
  const evaluation = selectedOptionId
    ? evaluateDemoAnswer(activeTab.id, selectedOptionId)
    : null;

  const handleSelectOption = (optionId: string) => {
    setSelectedByTab((prev) => ({ ...prev, [activeTab.id]: optionId }));
  };

  const handleResetTab = () => {
    setSelectedByTab((prev) => {
      const next = { ...prev };
      delete next[activeTab.id];
      return next;
    });
  };

  return (
    <section
      id="demonstracao"
      aria-labelledby="demo-heading"
      className="px-4 py-14 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="mx-auto max-w-4xl">
        <Reveal className="mb-8 text-center">
          <p className="text-sm font-semibold text-[#B83B0B]">
            Na prática, sem cadastro
          </p>
          <h2
            id="demo-heading"
            className="mt-1.5 text-2xl font-bold tracking-tight text-[#14294B] sm:text-3xl lg:text-4xl"
          >
            Do interesse à atividade
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base text-[#4B5563] sm:text-lg">
            O interesse define o contexto que prende a atenção; a habilidade
            curricular define o conteúdo trabalhado. Teste três exemplos prontos
            abaixo.
          </p>
        </Reveal>

        <Reveal delay={80}>
          {/* Tab selector */}
          <div
            role="tablist"
            aria-label="Exemplos de interesse e conteúdo"
            className="mb-5 grid grid-cols-1 gap-2 rounded-xl border border-slate-200 bg-white p-1.5 shadow-xs sm:grid-cols-3"
          >
            {DEMO_TABS.map((tab) => {
              const isSelected = tab.id === activeTab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  id={`tab-${tab.id}`}
                  aria-selected={isSelected}
                  aria-controls={`panel-${tab.id}`}
                  onClick={() => setActiveTabId(tab.id)}
                  className={`flex min-h-[48px] cursor-pointer flex-col items-start justify-center rounded-lg px-4 py-2.5 text-left transition-all duration-200 sm:items-center sm:text-center ${
                    isSelected
                      ? 'bg-[#14294B] text-white shadow-xs'
                      : 'text-[#1F2937] hover:bg-[#F7F8FA]'
                  }`}
                >
                  <span className="text-base font-bold leading-tight">
                    {tab.interest}
                  </span>
                  <span
                    className={`mt-0.5 text-xs font-medium ${
                      isSelected ? 'text-slate-200' : 'text-[#4B5563]'
                    }`}
                  >
                    {tab.subject} · {tab.topic}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Tab Panel */}
          <div
            key={activeTab.id}
            role="tabpanel"
            id={`panel-${activeTab.id}`}
            aria-labelledby={`tab-${activeTab.id}`}
            className="animate-tab-in rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8"
          >
            {/* Flow bar: Interesse -> Conteúdo -> Atividade */}
            <div className="mb-6 flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-slate-100 pb-5 text-sm">
              <div>
                <span className="text-[#4B5563]">Interesse: </span>
                <strong className="font-semibold text-[#14294B]">
                  {activeTab.interest}
                </strong>
              </div>
              <ArrowRight
                className="h-4 w-4 shrink-0 text-[#D9480F]"
                aria-hidden="true"
              />
              <div>
                <span className="text-[#4B5563]">Conteúdo: </span>
                <strong className="font-semibold text-[#14294B]">
                  {activeTab.subject} ({activeTab.topic.toLowerCase()})
                </strong>
              </div>
              <ArrowRight
                className="h-4 w-4 shrink-0 text-[#D9480F]"
                aria-hidden="true"
              />
              <span className="font-semibold text-[#B83B0B]">
                Pergunta gerada
              </span>
            </div>

            <h3 className="text-xl font-bold leading-snug text-[#14294B] sm:text-2xl">
              {activeTab.question}
            </h3>

            <div
              className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2"
              role="group"
              aria-label="Alternativas da atividade"
            >
              {activeTab.options.map((option) => {
                const isPicked = selectedOptionId === option.id;
                let optionClass =
                  'border-slate-200 bg-[#F7F8FA] text-[#1F2937] hover:-translate-y-0.5 hover:border-[#14294B]/40 hover:bg-white hover:shadow-xs';

                if (isPicked && option.isCorrect) {
                  optionClass =
                    'border-emerald-600 bg-emerald-50 text-emerald-950 ring-1 ring-emerald-600';
                } else if (isPicked && !option.isCorrect) {
                  optionClass =
                    'border-rose-600 bg-rose-50 text-rose-950 ring-1 ring-rose-600';
                }

                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => handleSelectOption(option.id)}
                    aria-pressed={isPicked}
                    className={`flex min-h-[52px] w-full cursor-pointer items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-base font-semibold transition-all duration-150 active:translate-y-0 sm:text-lg ${optionClass}`}
                  >
                    <span>{option.label}</span>
                    {isPicked &&
                      (option.isCorrect ? (
                        <CheckCircle2
                          className="h-5 w-5 shrink-0 text-emerald-700"
                          aria-hidden="true"
                        />
                      ) : (
                        <XCircle
                          className="h-5 w-5 shrink-0 text-rose-700"
                          aria-hidden="true"
                        />
                      ))}
                  </button>
                );
              })}
            </div>

            {/* Feedback area */}
            <div aria-live="polite" className="mt-6 min-h-[76px]">
              {evaluation ? (
                <div
                  key={`${activeTab.id}-${selectedOptionId}`}
                  className={`animate-tab-in flex flex-col justify-between gap-3 rounded-xl border p-4 sm:flex-row sm:items-center ${
                    evaluation.isCorrect
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                      : 'border-rose-200 bg-rose-50 text-rose-950'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {evaluation.isCorrect ? (
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700"
                        aria-hidden="true"
                      />
                    ) : (
                      <XCircle
                        className="mt-0.5 h-5 w-5 shrink-0 text-rose-700"
                        aria-hidden="true"
                      />
                    )}
                    <div>
                      <p className="text-sm font-bold">
                        {evaluation.statusLabel}
                      </p>
                      <p className="mt-0.5 text-base leading-snug">
                        {evaluation.feedback}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleResetTab}
                    className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center justify-center gap-1.5 self-start rounded-lg border border-current/20 bg-white/80 px-3.5 py-2 text-sm font-semibold text-[#14294B] transition-colors hover:bg-white sm:self-center"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    <span>Limpar</span>
                  </button>
                </div>
              ) : (
                <p className="rounded-xl border border-dashed border-slate-200 bg-[#F7F8FA] px-4 py-3.5 text-sm text-[#4B5563]">
                  Clique em uma das alternativas acima para ver o retorno
                  imediato da atividade.
                </p>
              )}
            </div>
          </div>

          <p className="mt-4 text-center text-sm text-[#4B5563]">{DEMO_NOTE}</p>
        </Reveal>
      </div>
    </section>
  );
}
