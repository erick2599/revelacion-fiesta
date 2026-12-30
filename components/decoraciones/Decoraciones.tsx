import { cn } from '@/lib/utils';

interface DecoracionProps {
  className?: string;
}

/** Nube tierna de estilo acuarela plana. */
export function Nube({ className }: DecoracionProps) {
  return (
    <svg viewBox="0 0 180 90" aria-hidden="true" className={cn('select-none', className)}>
      <path
        d="M36 76 C18 76 7 65 7 52 C7 40 17 30 30 29 C35 14 49 5 66 5 C84 5 98 15 104 30 C110 27 117 25 124 25 C143 25 158 40 158 58 C158 68 151 76 140 76 Z"
        fill="currentColor"
      />
      <path
        d="M132 64 C124 64 118 59 118 52 C118 45 124 40 131 40 C135 33 142 29 150 29 C162 29 172 39 172 52 C172 59 167 64 160 64 Z"
        fill="currentColor"
        opacity="0.65"
      />
    </svg>
  );
}

/** Estrella de cinco puntas. */
export function Estrella({ className }: DecoracionProps) {
  return (
    <svg viewBox="-12 -12 24 24" aria-hidden="true" className={cn('select-none', className)}>
      <path
        d="M0 -10 L2.94 -3.09 L10 -2.5 L4.7 2.2 L6.2 9.1 L0 5.5 L-6.2 9.1 L-4.7 2.2 L-10 -2.5 L-2.94 -3.09 Z"
        fill="currentColor"
      />
    </svg>
  );
}

/** Destello de cuatro puntas. */
export function Destello({ className }: DecoracionProps) {
  return (
    <svg viewBox="-16 -16 32 32" aria-hidden="true" className={cn('select-none', className)}>
      <path
        d="M0 -15 C2 -5 5 -2 15 0 C5 2 2 5 0 15 C-2 5 -5 2 -15 0 C-5 -2 -2 -5 0 -15 Z"
        fill="currentColor"
      />
    </svg>
  );
}

/** Huellita de osito. */
export function Patita({ className }: DecoracionProps) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={cn('select-none', className)}>
      <ellipse cx="16" cy="21" rx="8" ry="6.6" fill="currentColor" />
      <ellipse cx="6.5" cy="13" rx="3.4" ry="4.4" transform="rotate(-22 6.5 13)" fill="currentColor" />
      <ellipse cx="13" cy="7.5" rx="3.4" ry="4.5" fill="currentColor" />
      <ellipse cx="21" cy="7.5" rx="3.4" ry="4.5" fill="currentColor" />
      <ellipse cx="25.5" cy="13" rx="3.4" ry="4.4" transform="rotate(22 25.5 13)" fill="currentColor" />
    </svg>
  );
}

/** Corazoncito relleno. */
export function Corazon({ className }: DecoracionProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={cn('select-none', className)}>
      <path
        d="M12 21 C12 21 3 15.2 3 8.7 C3 5.4 5.5 3 8.6 3 C10.3 3 11.4 3.8 12 4.9 C12.6 3.8 13.7 3 15.4 3 C18.5 3 21 5.4 21 8.7 C21 15.2 12 21 12 21 Z"
        fill="currentColor"
      />
    </svg>
  );
}
