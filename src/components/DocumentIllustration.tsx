import type { HighlightDocumentData } from '../types/landing';
import { useRevealInView } from './MotionPrimitives';

interface DocumentIllustrationProps {
  data: HighlightDocumentData;
}

export function DocumentIllustration({ data }: DocumentIllustrationProps) {
  const { ref, isVisible } = useRevealInView<HTMLElement>();

  return (
    <figure
      ref={ref}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible
          ? 'translate3d(0, 0, 0)'
          : 'translate3d(0, 20px, 0)',
        transition:
          'opacity 520ms cubic-bezier(0.16, 1, 0.3, 1), transform 520ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      aria-label={`Ilustração ilustrativa de ${data.docTitle} para ${data.studentLabel}`}
      className="rounded-2xl border border-white/15 bg-white p-5 text-[#1F2937] shadow-2xl sm:p-6"
    >
      {/* Document top bar */}
      <div className="border-b border-slate-200 pb-4">
        <p className="text-xs font-semibold text-[#B83B0B]">{data.docLabel}</p>
        <div className="mt-1.5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <p className="text-lg font-bold tracking-tight text-[#14294B]">
            {data.docTitle}
          </p>
          <p className="text-sm font-bold text-[#14294B]">
            {data.studentLabel}
          </p>
        </div>
        <p className="mt-1 text-xs text-[#4B5563]">{data.periodLabel}</p>
      </div>

      {/* Bar chart block */}
      <div className="mt-5">
        <div className="mb-3 flex items-baseline justify-between gap-2">
          <p className="text-xs font-semibold text-[#14294B]">
            Acertos por área (dados fictícios)
          </p>
          <span className="text-xs text-[#4B5563] tabular-nums">0% – 100%</span>
        </div>

        <div className="space-y-3">
          {data.bars.map((bar, index) => (
            <div key={bar.label}>
              <div className="mb-1 flex items-center justify-between gap-2 text-xs sm:text-sm">
                <span
                  className={
                    bar.accent
                      ? 'font-semibold text-[#B83B0B]'
                      : 'font-medium text-[#1F2937]'
                  }
                >
                  {bar.label}
                </span>
                <span
                  className={`font-bold tabular-nums ${
                    bar.accent ? 'text-[#B83B0B]' : 'text-[#14294B]'
                  }`}
                >
                  {bar.value}%
                </span>
              </div>
              <div
                className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100"
                role="img"
                aria-label={`${bar.label}: ${bar.value}%`}
              >
                <div
                  className={`h-full origin-left rounded-full ${
                    bar.accent ? 'bg-[#D9480F]' : 'bg-[#14294B]'
                  }`}
                  style={{
                    width: `${bar.value}%`,
                    transform: isVisible ? 'scaleX(1)' : 'scaleX(0)',
                    transition: `transform 650ms cubic-bezier(0.16, 1, 0.3, 1) ${
                      140 + index * 85
                    }ms`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        <p className="mt-3.5 rounded-lg bg-[#F7F8FA] px-3 py-2.5 text-xs leading-relaxed text-[#4B5563]">
          {data.transferNote}
        </p>
      </div>

      {/* Structured document blocks */}
      <div className="mt-4 grid grid-cols-1 gap-3 border-t border-slate-200 pt-4 sm:grid-cols-2">
        {data.blocks.map((block) => (
          <div
            key={block.title}
            className="rounded-xl border border-slate-200 bg-[#F7F8FA] p-3.5"
          >
            <p className="text-xs font-bold text-[#14294B]">{block.title}</p>
            <p className="mt-1 text-xs leading-relaxed text-[#4B5563]">
              {block.detail}
            </p>
          </div>
        ))}
      </div>

      <figcaption className="mt-3 text-center text-[11px] text-[#4B5563]">
        Representação visual ilustrativa com dados fictícios (Estudante A, 5º ano).
      </figcaption>
    </figure>
  );
}
