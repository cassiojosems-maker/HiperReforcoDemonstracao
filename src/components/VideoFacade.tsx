import { useState } from 'react';
import { ExternalLink, Play, ShieldCheck } from 'lucide-react';
import {
  BRAND_NAME,
  buildYouTubeEmbedUrl,
  VIDEO_THUMB_PATH,
  YOUTUBE_VIDEO_ID,
  YOUTUBE_WATCH_URL,
} from '../utils/links';
import { BrandLogo } from './BrandLogo';
import { Reveal } from './MotionPrimitives';

interface VideoFacadeProps {
  eyebrow: string;
  title: string;
  subtitle: string;
}

export function VideoFacade({ eyebrow, title, subtitle }: VideoFacadeProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [thumbFailed, setThumbFailed] = useState(false);

  return (
    <section
      id="video"
      aria-labelledby="video-heading"
      className="scroll-mt-32 px-4 py-12 sm:px-6 sm:py-16 lg:px-8 xl:scroll-mt-24"
    >
      <div className="mx-auto max-w-[860px]">
        <Reveal className="mb-6 text-center">
          <p className="text-sm font-semibold text-[#B83B0B]">{eyebrow}</p>
          <h2
            id="video-heading"
            className="mt-1.5 text-2xl font-bold tracking-tight text-[#14294B] sm:text-3xl"
          >
            {title}
          </h2>
        </Reveal>

        <Reveal delay={80}>
          <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-slate-200/90 bg-[#0E1D37] shadow-lg transition-shadow duration-300 hover:shadow-xl">
            {isLoaded ? (
              <iframe
                src={buildYouTubeEmbedUrl(YOUTUBE_VIDEO_ID)}
                title={`${BRAND_NAME} — MVP em operação`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
                className="animate-modal-backdrop h-full w-full border-0"
              />
            ) : (
              <button
                type="button"
                onClick={() => setIsLoaded(true)}
                aria-label={`Reproduzir vídeo ${BRAND_NAME} — MVP em operação no YouTube`}
                className="group relative flex h-full w-full cursor-pointer flex-col items-center justify-center overflow-hidden bg-[#0E1D37] text-left text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9480F] focus-visible:ring-inset"
              >
                {!thumbFailed ? (
                  <>
                    <img
                      src={VIDEO_THUMB_PATH}
                      alt={`Miniatura do vídeo ${BRAND_NAME} — MVP em operação`}
                      decoding="async"
                      onError={() => setThumbFailed(true)}
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                    {/* Balanced contrast scrim so thumbnail stays legible while controls keep AA+ contrast */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E1D37]/95 via-[#0E1D37]/25 to-[#0E1D37]/25 transition-opacity duration-300 group-hover:via-[#0E1D37]/15"
                    />
                  </>
                ) : (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[#14294B]"
                  />
                )}

                {/* Centered Play CTA (nudged up slightly on compact mobile screens to keep bottom caption clear) */}
                <span className="relative z-10 -mt-7 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#D9480F] text-white shadow-2xl ring-4 ring-white/45 transition-transform duration-200 group-hover:scale-110 group-hover:bg-[#BE3E0C] group-focus-visible:scale-110 sm:mt-0 sm:h-20 sm:w-20">
                  <Play
                    className="ml-0.5 h-6 w-6 fill-current sm:ml-1 sm:h-8 sm:w-8"
                    aria-hidden="true"
                  />
                </span>

                {thumbFailed && (
                  <div className="relative z-10 mt-4 flex items-center gap-3">
                    <BrandLogo size="sm" onDark />
                    <span className="text-base font-bold tracking-tight text-white sm:text-lg">
                      {BRAND_NAME} · MVP em operação
                    </span>
                  </div>
                )}

                {/* Bottom info bar anchored inside a dedicated dark gradient band */}
                <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-3 bg-gradient-to-t from-[#0E1D37] via-[#0E1D37]/92 to-transparent px-4 pt-7 pb-3 sm:px-6 sm:pt-10 sm:pb-4">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-white sm:text-base">
                      {BRAND_NAME} — MVP em operação
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-slate-200 sm:text-sm">
                      Clique para carregar e assistir ao vídeo
                    </p>
                  </div>
                  <span className="shrink-0 rounded-md border border-white/20 bg-[#14294B]/95 px-2.5 py-1 text-xs font-semibold text-white">
                    2 min
                  </span>
                </div>
              </button>
            )}
          </div>

          <div className="mt-3 flex flex-col items-center justify-between gap-2 text-center sm:flex-row sm:text-left">
            <p className="flex items-center justify-center gap-2 text-sm text-[#4B5563]">
              <ShieldCheck
                className="h-4 w-4 shrink-0 text-[#14294B]"
                aria-hidden="true"
              />
              <span>{subtitle}</span>
            </p>
            <a
              href={YOUTUBE_WATCH_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-lg px-2 text-sm font-semibold text-[#14294B] underline decoration-[#14294B]/35 underline-offset-4 transition-colors hover:text-[#D9480F] hover:decoration-[#D9480F]"
            >
              <span>Abrir no YouTube</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
