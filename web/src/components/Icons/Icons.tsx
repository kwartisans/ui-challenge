import type { ReactNode } from 'react';

/**
 * Small inline SVG icons (24x24 grid, Lucide-style strokes). They are
 * decorative (aria-hidden): the text next to each icon carries the meaning.
 */
interface IconProps {
  size?: number;
  className?: string;
}

interface SvgIconProps extends IconProps {
  children: ReactNode;
  filled?: boolean;
}

function SvgIcon({ size = 14, className, filled = false, children }: SvgIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke={filled ? 'none' : 'currentColor'}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {children}
    </svg>
  );
}

export function SearchIcon({ size = 16, className }: IconProps) {
  return (
    <SvgIcon size={size} className={className}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </SvgIcon>
  );
}

export function CloseIcon({ size, className }: IconProps) {
  return (
    <SvgIcon size={size} className={className}>
      <path d="M18 6 6 18M6 6l12 12" />
    </SvgIcon>
  );
}

export function StarIcon({ size = 12, className }: IconProps) {
  return (
    <SvgIcon size={size} className={className} filled>
      <path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z" />
    </SvgIcon>
  );
}

export function BookIcon({ size, className }: IconProps) {
  return (
    <SvgIcon size={size} className={className}>
      <path d="M4 19.5V5a2 2 0 0 1 2-2h14v15H6.5A2.5 2.5 0 0 0 4 20.5 2.5 2.5 0 0 0 6.5 23H20" />
    </SvgIcon>
  );
}

export function QuestionIcon({ size, className }: IconProps) {
  return (
    <SvgIcon size={size} className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="M9.5 9a2.5 2.5 0 0 1 4.9.8c0 1.7-2.4 2.2-2.4 3.7" />
      <path d="M12 17h.01" />
    </SvgIcon>
  );
}

export function ClockIcon({ size, className }: IconProps) {
  return (
    <SvgIcon size={size} className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </SvgIcon>
  );
}
