'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/** Marca: punta de flecha (piloto) blanca y amarilla sobre baldosa roja (mismo dibujo que public/brand/iptvpilot-mark.svg). */
export function LogoMark({ size = 38 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="tt-logo__mark">
      <rect width="64" height="64" rx="14" fill="#b3121f" />
      <path d="M32 11 L50 49 L32 41 L14 49 Z" fill="#ffffff" />
      <path d="M32 11 L32 41 L14 49 Z" fill="#f4c20d" />
    </svg>
  );
}

/** Logo de IPTVPilot, enlaza al inicio (on the homepage it scrolls back to the top). */
export default function Logo({ onNavigate }) {
  const pathname = usePathname();
  const onClick = (e) => {
    onNavigate?.();
    if (pathname === '/') {
      e.preventDefault();
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    }
  };
  return (
    <Link href="/" className="mi-logo" aria-label="IPTVPilot, inicio" onClick={onClick}>
      <LogoMark />
      <span className="mi-logo__text">
        <span className="mi-logo__name">IPTVPilot</span>
        <span className="mi-logo__sub">IPTV España</span>
      </span>
    </Link>
  );
}
