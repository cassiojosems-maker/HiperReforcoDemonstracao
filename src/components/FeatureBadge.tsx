import { CheckCircle2, Clock } from 'lucide-react';
import type { FeatureStatus } from '../types/landing';

interface FeatureBadgeProps {
  status: FeatureStatus;
  label?: string;
  onDark?: boolean;
}

export function FeatureBadge({
  status,
  label,
  onDark = false,
}: FeatureBadgeProps) {
  const text =
    label ??
    (status === 'live' ? 'No ar' : 'Em validação com redes parceiras');

  const styles =
    status === 'live'
      ? onDark
        ? 'bg-emerald-500/15 text-emerald-100 border-emerald-400/35'
        : 'bg-emerald-50 text-emerald-900 border-emerald-200'
      : onDark
      ? 'bg-amber-400/15 text-amber-100 border-amber-300/40'
      : 'bg-amber-50 text-amber-900 border-amber-200';

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-semibold leading-snug ${styles}`}
    >
      {status === 'live' ? (
        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      ) : (
        <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      )}
      <span>{text}</span>
    </span>
  );
}
