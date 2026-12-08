import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import {
  BRAND_NAME,
  buildInternalRoute,
  buildTrialFormUrl,
} from '../utils/links';
import { BrandLogo } from './BrandLogo';
import { ScrollProgressBar } from './MotionPrimitives';

const BASE_NAV_LINKS = [
  { href: '#como-funciona', label: 'Como funciona' },
  { href: '#simulador-pee', label: 'Simulador' },
  { href: '#recursos', label: 'Recursos' },
  { href: '#seguranca', label: 'Segurança' },
  { href: '#perguntas', label: 'Perguntas' },
];

const NETWORKS_NAV_LINK = { href: '#redes', label: 'Redes de ensino' };

interface HeaderProps {
  showNetworksLink?: boolean;
}

export function Header({ showNetworksLink }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { pathname, search } = useLocation();
  const trialFormUrl = buildTrialFormUrl(search);
  const homeUrl = buildInternalRoute('/', search);
  const includeNetworks = showNetworksLink ?? pathname === '/professores';
  const navLinks = includeNetworks
    ? [
        ...BASE_NAV_LINKS.slice(0, 4),
        NETWORKS_NAV_LINK,
        BASE_NAV_LINKS[4],
      ]
    : BASE_NAV_LINKS;

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/90 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8 lg:px-8">
        <Link
          to={homeUrl}
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-lg py-1 text-[#14294B] transition-opacity duration-200 hover:opacity-85"
          aria-label={`${BRAND_NAME} — voltar para a página inicial`}
        >
          <BrandLogo size="sm" />
          <span className="text-lg font-extrabold tracking-tight sm:text-xl">
            {BRAND_NAME}
          </span>
        </Link>

        <nav
          aria-label="Navegação da página"
          className="hidden items-center gap-5 md:flex lg:gap-7"
        >
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 text-[15px] font-medium text-[#1F2937] underline-offset-4 transition-colors duration-150 hover:text-[#14294B] hover:underline"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href={trialFormUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-lg bg-[#D9480F] px-4 py-2 text-[15px] font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#BF3D0B] active:translate-y-0"
          >
            Teste gratuito
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu de navegação'}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-slate-200 text-[#14294B] transition-colors duration-150 hover:bg-slate-50 md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <ScrollProgressBar />

      {mobileMenuOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Navegação mobile"
          className="animate-dropdown-in border-t border-slate-200 bg-white px-4 py-3 shadow-md md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {navLinks.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-[#14294B] transition-colors hover:bg-[#F7F8FA]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
