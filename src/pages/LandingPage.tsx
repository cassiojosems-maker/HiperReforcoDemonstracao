import { useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Building2,
  Check,
  ChevronDown,
  ExternalLink,
  Info,
  Lock,
  Mail,
  Play,
} from 'lucide-react';
import type { Audience } from '../types/landing';
import { getPageContent } from '../data/landingContent';
import {
  BRAND_NAME,
  buildInternalRoute,
  buildTrialFormUrl,
  buildWhatsAppUrl,
  FIXED_DESCRIPTOR,
  SYSTEM_URL,
} from '../utils/links';
import { Header } from '../components/Header';
import { VideoFacade } from '../components/VideoFacade';
import { InterestDemo } from '../components/InterestDemo';
import { FeatureBadge } from '../components/FeatureBadge';
import { DocumentIllustration } from '../components/DocumentIllustration';
import { PeeSimulator } from '../components/PeeSimulator';
import { FeatureIcon } from '../components/FeatureIcon';
import { FaqAccordion } from '../components/FaqAccordion';
import { Footer } from '../components/Footer';
import {
  HeroSectionChips,
  PersistentSectionNav,
} from '../components/SectionNavigator';
import {
  Reveal,
  StaggerGroup,
  StaggerItem,
} from '../components/MotionPrimitives';

interface LandingPageProps {
  audience: Audience;
}

export function LandingPage({ audience }: LandingPageProps) {
  const { search } = useLocation();
  const heroRef = useRef<HTMLElement>(null);
  const [activeSectionId, setActiveSectionId] = useState<string | null>(null);
  const content = getPageContent(audience);
  const trialFormUrl = buildTrialFormUrl(search);
  const whatsappUrl = buildWhatsAppUrl(audience, search);
  const networksWhatsAppUrl = buildWhatsAppUrl('redes', search);
  const switchUrl = buildInternalRoute(content.switchAudience.to, search);

  return (
    <div className="min-h-screen bg-[#F7F8FA] text-[#1F2937]">
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#14294B] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
      >
        Ir para o conteúdo principal
      </a>

      {/* 1. Topo fixo */}
      <Header showNetworksLink={Boolean(content.networks)} />

      {/* Navegação persistente após sair do hero */}
      <PersistentSectionNav
        items={content.sectionNav}
        heroRef={heroRef}
        onActiveChange={setActiveSectionId}
      />

      <main id="conteudo-principal">
        {/* 2. Abertura (Hero) */}
        <section
          ref={heroRef}
          className="border-b border-slate-200/80 bg-white px-4 pt-4 pb-4 sm:px-6 sm:pt-5 sm:pb-5 lg:px-8 lg:pt-5 lg:pb-5"
        >
          <div className="mx-auto max-w-5xl text-center">
            <div key={`hero-${audience}`} className="animate-hero-in">
              <div className="mx-auto max-w-2xl">
                <p className="text-sm font-extrabold tracking-tight text-[#14294B] sm:text-base">
                  {BRAND_NAME}
                </p>
                <p className="mt-0.5 text-xs font-medium text-[#4B5563] sm:text-sm">
                  {FIXED_DESCRIPTOR}
                </p>
              </div>

              <h1 className="mx-auto mt-2.5 max-w-3xl text-[1.6rem] leading-[1.15] font-extrabold tracking-tight text-[#14294B] sm:text-[2.1rem] lg:text-[2.45rem]">
                {content.hero.title}
              </h1>

              <p className="mx-auto mt-2.5 max-w-2xl text-[15px] leading-relaxed text-[#1F2937] sm:text-base sm:leading-relaxed">
                {content.hero.subtitleBeforeItalic}
                {content.hero.subtitleItalic && (
                  <em className="font-semibold italic text-[#14294B]">
                    {content.hero.subtitleItalic}
                  </em>
                )}
                {content.hero.subtitleAfterItalic}
              </p>

              <div className="mt-4 flex flex-col items-stretch justify-center gap-2.5 sm:flex-row sm:items-center sm:gap-3.5">
                <a
                  href={trialFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#D9480F] px-6 py-2.5 text-base font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#BF3D0B] hover:shadow-md active:translate-y-0 sm:px-7"
                >
                  <span>{content.hero.primaryCta}</span>
                  <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href="#video"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[#14294B]/25 bg-white px-6 py-2.5 text-base font-semibold text-[#14294B] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#14294B] hover:bg-[#F7F8FA] active:translate-y-0"
                >
                  <Play
                    className="h-4 w-4 shrink-0 fill-current"
                    aria-hidden="true"
                  />
                  <span>{content.hero.secondaryCta}</span>
                </a>
              </div>

              <p className="mx-auto mt-2.5 max-w-2xl text-xs leading-relaxed font-medium text-[#374151] sm:text-sm">
                <Mail
                  className="mr-1.5 inline-block h-3.5 w-3.5 -translate-y-0.5 text-[#D9480F]"
                  aria-hidden="true"
                />
                {content.hero.trialNote}
              </p>

              <p className="mt-1 text-xs text-[#4B5563] sm:text-sm">
                {content.switchAudience.prompt}{' '}
                <Link
                  to={switchUrl}
                  className="inline-block whitespace-nowrap font-semibold text-[#14294B] underline decoration-[#14294B]/40 underline-offset-4 transition-colors duration-150 hover:text-[#D9480F] hover:decoration-[#D9480F]"
                >
                  {content.switchAudience.linkLabel}
                </Link>
              </p>

              <div className="mt-1.5 flex justify-center">
                <a
                  href="#como-funciona"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-medium text-[#4B5563] transition-colors hover:text-[#14294B] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#D9480F] sm:text-sm"
                >
                  <span>Role para ver o que o sistema faz</span>
                  <ChevronDown
                    className="animate-chevron-hint h-4 w-4 shrink-0 text-[#D9480F]"
                    aria-hidden="true"
                  />
                </a>
              </div>

              <HeroSectionChips
                items={content.sectionNav}
                activeId={activeSectionId}
              />
            </div>
          </div>
        </section>

        <div className="with-lateral-nav">
          {/* 3. Como funciona em 3 passos */}
          <section
            id="como-funciona"
            aria-labelledby="como-funciona-heading"
            className="scroll-mt-32 border-b border-slate-200/80 bg-[#F7F8FA] px-4 py-10 sm:px-6 sm:py-12 lg:px-8 xl:scroll-mt-24"
          >
            <div className="mx-auto max-w-6xl">
              <Reveal className="mx-auto max-w-2xl text-center">
                <h2
                  id="como-funciona-heading"
                  className="text-2xl font-bold tracking-tight text-[#14294B] sm:text-3xl lg:text-4xl"
                >
                  {content.howItWorks.title}
                </h2>
                <p className="mt-3 text-base text-[#4B5563] sm:text-lg">
                  {content.howItWorks.subtitle}
                </p>
              </Reveal>

              <StaggerGroup
                as="ol"
                className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6"
              >
                {content.howItWorks.steps.map((step, index) => (
                  <StaggerItem
                    key={step.number}
                    as="li"
                    index={index}
                    className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-sm sm:p-7"
                  >
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#14294B] text-base font-bold text-white tabular-nums">
                      {step.number}
                    </span>
                    <h3 className="mt-5 text-xl font-bold text-[#14294B]">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-base leading-relaxed text-[#1F2937]">
                      {step.description}
                    </p>
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </div>
          </section>

          {/* 4. Vídeo (carregamento só ao clicar) */}
          <VideoFacade
            eyebrow={content.video.eyebrow}
            title={content.video.title}
            subtitle={content.video.subtitle}
          />

          {/* 5. Demonstração interativa "do interesse à atividade" */}
          <InterestDemo />

          {/* 6. Destaque principal (faixa larga azul-marinho + ilustração em código) */}
          <section
            id="destaque"
            aria-labelledby="destaque-heading"
            className="scroll-mt-32 bg-[#14294B] px-4 py-16 text-white sm:px-6 sm:py-24 lg:px-8 xl:scroll-mt-24"
          >
          <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-6">
              <FeatureBadge
                status={content.highlight.badgeStatus}
                label={content.highlight.badgeLabel}
                onDark
              />

              <h2
                id="destaque-heading"
                className="mt-4 text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-[2.25rem] lg:leading-[1.2]"
              >
                {content.highlight.title}
              </h2>

              <p className="mt-4 text-[17px] leading-relaxed text-slate-200 sm:text-lg">
                {content.highlight.bodyBeforeBold}
                <strong className="font-semibold text-white">
                  {content.highlight.bodyBold}
                </strong>
                {content.highlight.bodyAfterBold}
              </p>

              <ul className="mt-6 space-y-3">
                {content.highlight.checklist.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-base text-slate-100"
                  >
                    <span className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#D9480F] text-white">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {content.highlight.note && (
                <p className="mt-6 border-t border-white/15 pt-4 text-sm leading-relaxed text-slate-300">
                  {content.highlight.note}
                </p>
              )}
            </Reveal>

            <div className="lg:col-span-6">
              <DocumentIllustration data={content.highlight.document} />
            </div>
          </div>
        </section>

        {/* 6B. Simulador interativo do Plano Educacional Especializado (PAEE + PEI) */}
        <PeeSimulator audience={audience} />

        {/* 7. Recursos */}
        <section
          id="recursos"
          aria-labelledby="recursos-heading"
          className="scroll-mt-32 px-4 py-16 sm:px-6 sm:py-22 lg:px-8 xl:scroll-mt-24"
        >
          <div className="mx-auto max-w-6xl">
            <Reveal className="mx-auto max-w-2xl text-center">
              <h2
                id="recursos-heading"
                className="text-2xl font-bold tracking-tight text-[#14294B] sm:text-3xl lg:text-4xl"
              >
                {content.features.title}
              </h2>
              <p className="mt-3 text-base text-[#4B5563] sm:text-lg">
                {content.features.subtitle}
              </p>
            </Reveal>

            <StaggerGroup className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {content.features.items.map((feature, index) => (
                <StaggerItem
                  key={feature.id}
                  as="article"
                  index={index}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#14294B]/8 text-[#14294B]">
                        <FeatureIcon icon={feature.icon} className="h-5 w-5" />
                      </span>
                    </div>

                    <h3 className="mt-4 text-lg font-bold leading-snug text-[#14294B]">
                      {feature.title}
                    </h3>

                    <p className="mt-2 text-base leading-relaxed text-[#4B5563]">
                      {feature.description}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-slate-100 pt-3">
                    <FeatureBadge status={feature.status} />
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </section>

        {/* 8. Onde se encaixa */}
        <section
          aria-labelledby="onde-encaixa-heading"
          className="border-y border-slate-200/80 bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
        >
          <div className="mx-auto max-w-6xl">
            <Reveal className="mx-auto max-w-2xl text-center">
              <h2
                id="onde-encaixa-heading"
                className="text-2xl font-bold tracking-tight text-[#14294B] sm:text-3xl lg:text-4xl"
              >
                {content.whereItFits.title}
              </h2>
              <p className="mt-3 text-base text-[#4B5563] sm:text-lg">
                {content.whereItFits.subtitle}
              </p>
            </Reveal>

            <StaggerGroup className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {content.whereItFits.items.map((item, index) => (
                <StaggerItem
                  key={item.title}
                  index={index}
                  className="rounded-2xl border border-slate-200 bg-[#F7F8FA] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-sm sm:p-7"
                >
                  <h3 className="text-xl font-bold text-[#14294B]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-[#1F2937]">
                    {item.description}
                    {item.emphasis && (
                      <strong className="font-semibold text-[#14294B]">
                        {item.emphasis}
                      </strong>
                    )}
                    {item.descriptionAfter}
                  </p>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </section>

        {/* 9. Quem já está usando */}
        <section
          aria-labelledby="prova-heading"
          className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
        >
          <div className="mx-auto max-w-4xl">
            <Reveal className="text-center">
              <h2
                id="prova-heading"
                className="text-2xl font-bold tracking-tight text-[#14294B] sm:text-3xl lg:text-4xl"
              >
                {content.socialProof.title}
              </h2>
              <p className="mt-3 text-base text-[#4B5563] sm:text-lg">
                {content.socialProof.subtitle}
              </p>
            </Reveal>

            <StaggerGroup
              as="ul"
              className="mt-8 divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs"
            >
              {content.socialProof.items.map((item, index) => (
                <StaggerItem
                  key={item}
                  as="li"
                  index={index}
                  className="flex items-start gap-3.5 px-5 py-4 sm:px-6 sm:py-5"
                >
                  <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#D9480F]/10 text-[#D9480F]">
                    <Award className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="text-base leading-relaxed text-[#1F2937] sm:text-[17px]">
                    {item}
                  </span>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </section>

        {/* 10. Segurança e proteção de dados */}
        <section
          id="seguranca"
          aria-labelledby="seguranca-heading"
          className="scroll-mt-32 border-t border-slate-200/80 bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8 xl:scroll-mt-24"
        >
          <div className="mx-auto max-w-5xl">
            <Reveal className="mx-auto max-w-2xl text-center">
              <h2
                id="seguranca-heading"
                className="text-2xl font-bold tracking-tight text-[#14294B] sm:text-3xl lg:text-4xl"
              >
                {content.security.title}
              </h2>
              <p className="mt-3 text-base text-[#4B5563] sm:text-lg">
                {content.security.subtitle}
              </p>
            </Reveal>

            <StaggerGroup
              as="ul"
              className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5"
            >
              {content.security.items.map((item, index) => (
                <StaggerItem
                  key={item}
                  as="li"
                  index={index}
                  className="flex items-start gap-3.5 rounded-2xl border border-slate-200 bg-[#F7F8FA] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-sm sm:p-6"
                >
                  <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#14294B] text-white">
                    <Lock className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="text-base leading-relaxed text-[#1F2937]">
                    {item}
                  </span>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </section>

        {/* 11. O que o HiperReforço não é */}
        <section
          aria-labelledby="limites-heading"
          className="bg-[#EEF1F5] px-4 py-14 sm:px-6 sm:py-18 lg:px-8"
        >
          <Reveal className="mx-auto max-w-4xl rounded-2xl border border-slate-300/70 bg-white/80 p-6 sm:p-8 lg:p-10">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-200 text-[#14294B]">
                <Info className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h2
                  id="limites-heading"
                  className="text-2xl font-bold tracking-tight text-[#14294B] sm:text-3xl"
                >
                  {content.whatItIsNot.title}
                </h2>
                <p className="mt-1 text-base text-[#4B5563]">
                  {content.whatItIsNot.subtitle}
                </p>
              </div>
            </div>

            <ul className="mt-6 space-y-3 border-t border-slate-200 pt-6">
              {content.whatItIsNot.items.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-base leading-relaxed text-[#1F2937] sm:text-[17px]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#14294B]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </section>

        {/* 11B. Para secretarias e redes de ensino (somente /professores) */}
        {content.networks && (
          <section
            id="redes"
            aria-labelledby="redes-heading"
            className="scroll-mt-32 border-t border-slate-200/80 bg-[#F7F8FA] px-4 pt-14 pb-2 sm:px-6 sm:pt-18 sm:pb-4 lg:px-8 xl:scroll-mt-24"
          >
            <Reveal className="mx-auto max-w-4xl rounded-2xl border border-slate-300/70 bg-white p-6 shadow-xs sm:p-8 lg:p-10">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#14294B]/10 text-[#14294B]">
                  <Building2 className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h2
                    id="redes-heading"
                    className="text-2xl font-bold tracking-tight text-[#14294B] sm:text-3xl"
                  >
                    {content.networks.title}
                  </h2>
                  <p className="mt-1 text-base text-[#4B5563]">
                    {content.networks.subtitle}
                  </p>
                </div>
              </div>

              <ul className="mt-6 space-y-3 border-t border-slate-200 pt-6">
                {content.networks.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-base leading-relaxed text-[#1F2937] sm:text-[17px]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#14294B]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 border-t border-slate-200 pt-6">
                <a
                  href={networksWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-[#D9480F] px-7 py-3 text-base font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#BF3D0B] hover:shadow-md active:translate-y-0 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#14294B] sm:text-[17px]"
                >
                  <span>{content.networks.ctaLabel}</span>
                  <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </Reveal>
          </section>
        )}

        {/* 12. Perguntas frequentes */}
        <section
          id="perguntas"
          aria-labelledby="faq-heading"
          className="scroll-mt-32 px-4 py-16 sm:px-6 sm:py-20 lg:px-8 xl:scroll-mt-24"
        >
          <div className="mx-auto max-w-3xl">
            <Reveal>
              <h2
                id="faq-heading"
                className="mb-8 text-center text-2xl font-bold tracking-tight text-[#14294B] sm:text-3xl lg:text-4xl"
              >
                {content.faq.title}
              </h2>
            </Reveal>
            <Reveal delay={80}>
              <FaqAccordion items={content.faq.items} />
            </Reveal>
          </div>
        </section>

        {/* 13. Chamada final */}
        <section
          aria-labelledby="cta-final-heading"
          className="px-4 pb-16 sm:px-6 sm:pb-24 lg:px-8"
        >
          <Reveal className="mx-auto max-w-4xl rounded-3xl border border-slate-200 bg-white px-6 py-12 text-center shadow-sm sm:px-10 sm:py-16">
            <p className="text-sm font-semibold text-[#B83B0B]">
              Teste gratuito · Acesso via Gmail
            </p>
            <h2
              id="cta-final-heading"
              className="mx-auto mt-2 max-w-2xl text-2xl font-extrabold tracking-tight text-[#14294B] sm:text-3xl lg:text-4xl"
            >
              {content.finalCta.title}
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#4B5563] sm:text-[17px]">
              {content.finalCta.description}
            </p>

            <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center sm:gap-4">
              <a
                href={trialFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-[#D9480F] px-7 py-3 text-base font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#BF3D0B] hover:shadow-md active:translate-y-0 sm:text-[17px]"
              >
                <span>{content.finalCta.primaryButton}</span>
                <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
              </a>

              <a
                href={SYSTEM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl border-2 border-[#14294B] bg-white px-7 py-3 text-base font-semibold text-[#14294B] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#14294B] hover:text-white active:translate-y-0 sm:text-[17px]"
              >
                <span>{content.finalCta.secondaryButton}</span>
                <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>

            <p className="mt-6 text-sm text-[#4B5563]">
              {content.finalCta.whatsappPrompt}{' '}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block whitespace-nowrap font-semibold text-[#14294B] underline decoration-[#14294B]/40 underline-offset-4 transition-colors hover:text-[#D9480F] hover:decoration-[#D9480F]"
              >
                Falar no WhatsApp
              </a>
            </p>
          </Reveal>
        </section>
        </div>
      </main>

      {/* 14. Rodapé */}
      <Footer audience={audience} />
    </div>
  );
}
