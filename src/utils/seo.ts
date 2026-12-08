import { FIXED_DESCRIPTOR } from './links';

export interface RouteMeta {
  title: string;
  description: string;
}

const ROUTE_META_MAP: Record<string, RouteMeta> = {
  '/': {
    title: 'HiperReforço · Tecnologia assistiva para AEE',
    description: `${FIXED_DESCRIPTOR}. Escolha seu perfil: professores ou especialistas.`,
  },
  '/professores': {
    title: 'HiperReforço · Para professores',
    description: 'Do interesse do estudante à atividade, e da atividade ao PEI.',
  },
  '/especialistas': {
    title: 'HiperReforço · Para especialistas',
    description:
      'Atividades entre as sessões e um relatório do período para a sua análise.',
  },
};

export function getRouteMeta(pathname: string): RouteMeta {
  const normalized =
    pathname.length > 1 && pathname.endsWith('/')
      ? pathname.slice(0, -1)
      : pathname;
  return ROUTE_META_MAP[normalized] ?? ROUTE_META_MAP['/'];
}

function setMetaTag(attr: 'name' | 'property', key: string, content: string): void {
  if (typeof document === 'undefined') return;
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function applyRouteMeta(pathname: string): RouteMeta {
  const meta = getRouteMeta(pathname);
  if (typeof document !== 'undefined') {
    document.title = meta.title;
    setMetaTag('name', 'description', meta.description);
    setMetaTag('property', 'og:title', meta.title);
    setMetaTag('property', 'og:description', meta.description);
    setMetaTag('name', 'twitter:title', meta.title);
    setMetaTag('name', 'twitter:description', meta.description);
    if (typeof window !== 'undefined') {
      setMetaTag(
        'property',
        'og:url',
        `${window.location.origin}${window.location.pathname}`
      );
    }
  }
  return meta;
}
