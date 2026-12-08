import type { Audience } from '../types/landing';

export const BRAND_NAME = 'HiperReforço';
export const FIXED_DESCRIPTOR =
  'Tecnologia assistiva para acessibilidade metodológica e documentação do AEE';
export const LOGO_PATH = '/assets/aistudio/Logo_Hiper_6b9825ae.jpeg';
export const YOUTUBE_VIDEO_ID = 'tjny4N8mi8A';
export const YOUTUBE_WATCH_URL = `https://youtu.be/${YOUTUBE_VIDEO_ID}`;
export const VIDEO_THUMB_PATH = '/assets/video-thumb.jpg';
export const TRIAL_FORM_URL = 'https://hiperreforco-validacao.ai.studio';
export const SYSTEM_URL = 'https://hiperrefor-o.ai.studio/';
export const WHATSAPP_PHONE = '5567992352174';
export const WHATSAPP_DISPLAY = '(67) 99235-2174';
export const CONTACT_EMAIL = 'vidyaconsultoriaeauditoria@gmail.com';
export const LOCATION_TEXT = 'Campo Grande · MS';
export const DISCLAIMER_TEXT =
  'Para uso educacional. Não substitui avaliação clínica especializada.';
export const PRIVACY_MODAL_TEXT =
  'A navegação nesta página não exige login e não usa cookies de rastreamento. O vídeo do YouTube só é carregado se você clicar nele. Se você optar por entrar com sua conta Google no Simulador para salvar cenários ilustrativos, apenas os parâmetros escolhidos ficam gravados de forma isolada na sua conta (não informe nomes ou dados reais de estudantes). Contato sobre dados: vidyaconsultoriaeauditoria@gmail.com.';

export type WhatsAppChannel = Audience | 'geral' | 'redes';

const WHATSAPP_BASE_MESSAGES: Record<WhatsAppChannel, string> = {
  professores:
    'Olá! Vi a página do HiperReforço e sou professor(a). Quero testar.',
  especialistas:
    'Olá! Vi a página do HiperReforço e sou especialista. Quero testar.',
  geral: 'Olá! Vi o site do HiperReforço e quero saber mais.',
  redes:
    'Olá! Vi a página do HiperReforço e falo por uma secretaria/rede de ensino. Quero conversar sobre um piloto.',
};

/**
 * Extracts and cleans the `?origem=` parameter from a URL search string.
 */
export function extractOrigemParam(search: string): string | null {
  if (!search) return null;
  const params = new URLSearchParams(search);
  const raw = params.get('origem');
  if (!raw) return null;
  const trimmed = raw.trim().slice(0, 64);
  return trimmed.length > 0 ? trimmed : null;
}

/**
 * Builds the WhatsApp URL with the audience-specific message and optional `?origem=` suffix.
 */
export function buildWhatsAppUrl(
  audience: WhatsAppChannel,
  search = ''
): string {
  const baseMessage = WHATSAPP_BASE_MESSAGES[audience];
  const origem = extractOrigemParam(search);
  const fullMessage = origem ? `${baseMessage} (origem: ${origem})` : baseMessage;
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(fullMessage)}`;
}

/**
 * Builds the external free-trial validation form URL, preserving `?origem=` when present.
 */
export function buildTrialFormUrl(search = ''): string {
  const origem = extractOrigemParam(search);
  if (!origem) return TRIAL_FORM_URL;
  const params = new URLSearchParams({ origem });
  return `${TRIAL_FORM_URL}?${params.toString()}`;
}

/**
 * Preserves `?origem=` when linking between routes inside the app.
 */
export function buildInternalRoute(pathname: string, search = ''): string {
  const origem = extractOrigemParam(search);
  if (!origem) return pathname;
  const params = new URLSearchParams({ origem });
  return `${pathname}?${params.toString()}`;
}

/**
 * Builds the privacy-enhanced YouTube embed URL (loaded only on click).
 */
export function buildYouTubeEmbedUrl(videoId = YOUTUBE_VIDEO_ID): string {
  return `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`;
}
