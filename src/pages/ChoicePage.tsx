import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, BookOpen, ClipboardList, ExternalLink } from 'lucide-react';
import {
  BRAND_NAME,
  buildInternalRoute,
  buildTrialFormUrl,
  FIXED_DESCRIPTOR,
} from '../utils/links';
import { BrandLogo } from '../components/BrandLogo';
import { Footer } from '../components/Footer';

export function ChoicePage() {
  const { search } = useLocation();
  const professoresUrl = buildInternalRoute('/professores', search);
  const especialistasUrl = buildInternalRoute('/especialistas', search);
  const trialFormUrl = buildTrialFormUrl(search);

  return (
    <div className="flex min-h-screen flex-col bg-[#F7F8FA] text-[#1F2937]">
      <main className="flex flex-1 flex-col justify-center px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto w-full max-w-4xl">
          <div className="animate-hero-in flex flex-col items-center text-center">
            <BrandLogo size="xl" />
            <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-[#14294B] sm:text-4xl lg:text-5xl">
              {BRAND_NAME}
            </h1>
            <p className="mt-2 max-w-xl text-base font-medium text-[#4B5563] sm:text-lg">
              {FIXED_DESCRIPTOR}
            </p>
            <p className="mt-6 max-w-2xl text-[17px] leading-relaxed text-[#1F2937] sm:text-lg">
              Selecione a opção que melhor descreve a sua atuação para conhecer
              como o sistema apoia o seu trabalho.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2">
            <div
              className="animate-hero-in"
              style={{ animationDelay: '80ms' }}
            >
              <Link
                to={professoresUrl}
                className="group flex h-full min-h-[220px] flex-col justify-between rounded-2xl border-2 border-slate-200 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#14294B] hover:shadow-md sm:p-8"
              >
                <div>
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#14294B] text-white transition-transform duration-200 group-hover:scale-105">
                    <BookOpen className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h2 className="mt-5 text-2xl font-extrabold tracking-tight text-[#14294B]">
                    Sou professor(a)
                  </h2>
                  <p className="mt-2.5 text-base leading-relaxed text-[#4B5563]">
                    Para professores de AEE, professores regentes da sala comum
                    e coordenação pedagógica.
                  </p>
                </div>

                <span className="mt-6 inline-flex min-h-[44px] items-center gap-2 text-base font-semibold text-[#D9480F] transition-transform duration-200 group-hover:translate-x-1">
                  <span>Ver página para professores</span>
                  <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
                </span>
              </Link>
            </div>

            <div
              className="animate-hero-in"
              style={{ animationDelay: '150ms' }}
            >
              <Link
                to={especialistasUrl}
                className="group flex h-full min-h-[220px] flex-col justify-between rounded-2xl border-2 border-slate-200 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#14294B] hover:shadow-md sm:p-8"
              >
                <div>
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#D9480F] text-white transition-transform duration-200 group-hover:scale-105">
                    <ClipboardList className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h2 className="mt-5 text-2xl font-extrabold tracking-tight text-[#14294B]">
                    Sou especialista
                  </h2>
                  <p className="mt-2.5 text-base leading-relaxed text-[#4B5563]">
                    Para neuropedagogas, psicopedagogas e profissionais que
                    atendem crianças fora da escola.
                  </p>
                </div>

                <span className="mt-6 inline-flex min-h-[44px] items-center gap-2 text-base font-semibold text-[#D9480F] transition-transform duration-200 group-hover:translate-x-1">
                  <span>Ver página para especialistas</span>
                  <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
                </span>
              </Link>
            </div>
          </div>

          <div
            className="animate-hero-in mt-8 rounded-2xl border border-slate-200 bg-white px-5 py-4 text-center shadow-xs sm:flex sm:items-center sm:justify-between sm:gap-4 sm:px-6 sm:text-left"
            style={{ animationDelay: '220ms' }}
          >
            <p className="text-sm leading-relaxed text-[#374151] sm:text-[15px]">
              <strong className="font-semibold text-[#14294B]">
                Teste gratuito disponível:
              </strong>{' '}
              responda ao formulário informando o seu e-mail do Gmail para
              liberar o acesso.
            </p>
            <a
              href={trialFormUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-xl bg-[#D9480F] px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#BF3D0B] sm:mt-0"
            >
              <span>Solicitar acesso gratuito</span>
              <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </main>

      <Footer audience="geral" />
    </div>
  );
}
