import {
  BarChart3,
  ClipboardCheck,
  Compass,
  Eye,
  FileText,
  Layers,
  MessageSquareText,
  Printer,
  School,
  Sparkles,
} from 'lucide-react';
import type { FeatureIconKey } from '../types/landing';

interface FeatureIconProps {
  icon: FeatureIconKey;
  className?: string;
}

export function FeatureIcon({
  icon,
  className = 'h-5 w-5',
}: FeatureIconProps) {
  switch (icon) {
    case 'sparkles':
      return <Sparkles className={className} aria-hidden="true" />;
    case 'printer':
      return <Printer className={className} aria-hidden="true" />;
    case 'layers':
      return <Layers className={className} aria-hidden="true" />;
    case 'fileText':
      return <FileText className={className} aria-hidden="true" />;
    case 'barChart':
      return <BarChart3 className={className} aria-hidden="true" />;
    case 'clipboardCheck':
      return <ClipboardCheck className={className} aria-hidden="true" />;
    case 'compass':
      return <Compass className={className} aria-hidden="true" />;
    case 'eye':
      return <Eye className={className} aria-hidden="true" />;
    case 'messageSquare':
      return <MessageSquareText className={className} aria-hidden="true" />;
    case 'school':
      return <School className={className} aria-hidden="true" />;
  }
}
