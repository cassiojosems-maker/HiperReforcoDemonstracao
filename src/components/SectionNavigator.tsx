import { useEffect, useRef, useState, type RefObject } from 'react';
import {
  BarChart3,
  Building2,
  HelpCircle,
  ListChecks,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react';
import type { SectionNavIconKey, SectionNavItem } from '../types/landing';

function SectionNavIcon({
  icon,
  className = 'h-4 w-4 shrink-0',
}: {
  icon: SectionNavIconKey;
  className?: string;
}) {
  switch (icon) {
    case 'listChecks':
      return <ListChecks className={className} aria-hidden="true" />;
    case 'barChart':
      return <BarChart3 className={className} aria-hidden="true" />;
    case 'sliders':
      return <SlidersHorizontal className={className} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={className} aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'building':
      return <Building2 className={className} aria-hidden="true" />;
    case 'help':
      return <HelpCircle className={className} aria-hidden="true" />;
  }
}

interface HeroSectionChipsProps {
  items: SectionNavItem[];
  activeId?: string | null;
}

export function HeroSectionChips({ items, activeId }: HeroSectionChipsProps) {
  return (
    <nav
      aria-label="Seções da página"
      className="mx-auto mt-1.5 max-w-5xl"
    >
      <ul className="no-scrollbar -mx-4 flex flex-nowrap items-center gap-2 overflow-x-auto px-4 pb-0.5 sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0 sm:pb-0">
        {items.map((item) => {
          const isActive = activeId === item.id;
          return (
            <li key={item.id} className="shrink-0">
              <a
                href={`#${item.id}`}
                aria-current={isActive ? 'true' : undefined}
                className={`inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-2 text-xs font-semibold transition-all duration-150 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#D9480F] sm:text-[13px] ${
                  isActive
                    ? 'border-[#14294B] bg-[#14294B] text-white shadow-xs'
                    : 'border-slate-200 bg-[#F7F8FA] text-[#1F2937] hover:border-[#14294B] hover:bg-[#14294B]/5 hover:text-[#14294B]'
                }`}
              >
                <SectionNavIcon
                  icon={item.icon}
                  className={`h-3.5 w-3.5 shrink-0 ${
                    isActive ? 'text-orange-300' : 'text-[#D9480F]'
                  }`}
                />
                <span>{item.label}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

interface PersistentSectionNavProps {
  items: SectionNavItem[];
  heroRef: RefObject<HTMLElement | null>;
  onActiveChange?: (id: string | null) => void;
}

export function PersistentSectionNav({
  items,
  heroRef,
  onActiveChange,
}: PersistentSectionNavProps) {
  const [pastHero, setPastHero] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [isDesktopXl, setIsDesktopXl] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(min-width: 1280px)').matches
      : false
  );
  const mobileChipRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1280px)');
    const handleChange = () => setIsDesktopXl(mq.matches);
    handleChange();
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl) return;

    const updateHeroState = () => {
      const rect = heroEl.getBoundingClientRect();
      setPastHero(rect.bottom <= 72);
    };

    updateHeroState();

    if (typeof IntersectionObserver === 'undefined') {
      window.addEventListener('scroll', updateHeroState, { passive: true });
      return () => window.removeEventListener('scroll', updateHeroState);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setPastHero(!entry.isIntersecting && entry.boundingClientRect.bottom <= 72);
      },
      { rootMargin: '-64px 0px 0px 0px', threshold: 0 }
    );

    observer.observe(heroEl);
    return () => observer.disconnect();
  }, [heroRef]);

  useEffect(() => {
    const ids = items.map((item) => item.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const computeActive = () => {
      const activationLine = Math.min(260, window.innerHeight * 0.35);
      let current: string | null = null;
      for (const el of elements) {
        if (el.getBoundingClientRect().top <= activationLine) {
          current = el.id;
        }
      }
      setActiveId(current ?? ids[0]);
    };

    computeActive();

    if (typeof IntersectionObserver === 'undefined') {
      window.addEventListener('scroll', computeActive, { passive: true });
      return () => window.removeEventListener('scroll', computeActive);
    }

    const observer = new IntersectionObserver(
      () => {
        computeActive();
      },
      {
        rootMargin: '-120px 0px -55% 0px',
        threshold: [0, 0.1, 0.25],
      }
    );

    for (const el of elements) {
      observer.observe(el);
    }

    window.addEventListener('scroll', computeActive, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', computeActive);
    };
  }, [items]);

  useEffect(() => {
    onActiveChange?.(pastHero ? activeId : null);
  }, [activeId, onActiveChange, pastHero]);

  useEffect(() => {
    if (!pastHero || isDesktopXl || !activeId) return;
    const chipEl = mobileChipRefs.current[activeId];
    if (!chipEl) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    chipEl.scrollIntoView({
      behavior: reduced ? 'auto' : 'smooth',
      block: 'nearest',
      inline: 'center',
    });
  }, [activeId, isDesktopXl, pastHero]);

  if (!pastHero) return null;

  if (isDesktopXl) {
    return (
      <aside className="fixed top-24 right-4 z-30 w-[196px]">
        <nav
          aria-label="Seções da página"
          className="rounded-2xl border border-slate-200/90 bg-white/95 p-2 shadow-md backdrop-blur-sm"
        >
          <p className="px-2.5 pt-1 pb-1.5 text-[11px] font-bold tracking-wide text-[#4B5563] uppercase">
            Nesta página
          </p>
          <ul className="space-y-0.5">
            {items.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? 'true' : undefined}
                    className={`flex min-h-[44px] items-center gap-2 rounded-xl px-2.5 py-2 text-[13px] font-semibold transition-colors duration-150 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#D9480F] ${
                      isActive
                        ? 'bg-[#14294B] text-white shadow-2xs'
                        : 'text-[#1F2937] hover:bg-[#14294B]/6 hover:text-[#14294B]'
                    }`}
                  >
                    <SectionNavIcon
                      icon={item.icon}
                      className={`h-4 w-4 shrink-0 ${
                        isActive ? 'text-orange-300' : 'text-[#D9480F]'
                      }`}
                    />
                    <span className="leading-tight">{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </aside>
    );
  }

  return (
    <div className="fixed inset-x-0 top-16 z-30 border-b border-slate-200/90 bg-white/95 shadow-xs backdrop-blur-sm">
      <nav aria-label="Seções da página" className="mx-auto max-w-6xl">
        <ul className="no-scrollbar flex flex-nowrap items-center gap-2 overflow-x-auto px-4 py-1.5 sm:px-6">
          {items.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id} className="shrink-0">
                <a
                  ref={(el) => {
                    mobileChipRefs.current[item.id] = el;
                  }}
                  href={`#${item.id}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={`inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors duration-150 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#D9480F] ${
                    isActive
                      ? 'border-[#14294B] bg-[#14294B] text-white shadow-2xs'
                      : 'border-slate-200 bg-[#F7F8FA] text-[#1F2937] hover:border-[#14294B] hover:bg-[#14294B]/5 hover:text-[#14294B]'
                  }`}
                >
                  <SectionNavIcon
                    icon={item.icon}
                    className={`h-3.5 w-3.5 shrink-0 ${
                      isActive ? 'text-orange-300' : 'text-[#D9480F]'
                    }`}
                  />
                  <span>{item.label}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
