'use client';

import Link from 'next/link';
import { useId, useMemo, useState } from 'react';
import Icon from './Icon';
import { helpIndex } from '@/data/help';
import { allFaq } from '@/data/faq';
import { guides } from '@/data/guides';

const strip = (s) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, '');

const index = [
  ...helpIndex.map((a) => ({ type: a.category, title: a.title, text: a.text, href: `/support/${a.categoryId}/#${a.slug}` })),
  ...allFaq.map((f) => ({ type: 'Preguntas', title: f.q, text: strip(f.a), href: '/faq/' })),
  ...guides.map((g) => ({ type: 'Guía de instalación', title: g.title, text: strip(g.intro), href: `/installation/${g.slug}/` })),
];

const suggestions = ['cortes', 'acceso', 'Firestick', 'guía de TV', 'reembolso', 'MAG'];

/** Instant client-side search over help articles, FAQ answers and setup guides. */
export default function HelpSearch() {
  const id = useId();
  const [q, setQ] = useState('');
  const results = useMemo(() => {
    const words = q.toLowerCase().split(/\s+/).filter((w) => w.length > 1);
    if (!words.length) return [];
    return index
      .map((it) => {
        const t = it.title.toLowerCase();
        const b = it.text.toLowerCase();
        let score = 0;
        for (const w of words) {
          if (t.includes(w)) score += 3;
          else if (b.includes(w)) score += 1;
          else return null;
        }
        return { ...it, score };
      })
      .filter(Boolean)
      .sort((a, b) => b.score - a.score)
      .slice(0, 8);
  }, [q]);

  return (
    <div className="help-search" role="search">
      <label htmlFor={`${id}-q`} className="sr-only">Buscar en el centro de ayuda</label>
      <div className="help-search__box">
        <Icon name="search" />
        <input
          id={`${id}-q`}
          type="search"
          placeholder="p. ej. cortes, error de acceso, LG TV…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          autoComplete="off"
          aria-describedby={`${id}-status`}
        />
        {q && (
          <button type="button" className="help-search__clear" onClick={() => setQ('')} aria-label="Borrar búsqueda">
            <Icon name="close" />
          </button>
        )}
      </div>
      <div className="help-search__chips">
        <span>Más buscado:</span>
        {suggestions.map((s) => (
          <button key={s} type="button" className="chip chip--sm" onClick={() => setQ(s)}>{s}</button>
        ))}
      </div>
      <p id={`${id}-status`} className="sr-only" aria-live="polite">
        {q.trim().length > 1 ? `${results.length} ${results.length === 1 ? 'resultado' : 'resultados'}` : ''}
      </p>
      {q.trim().length > 1 && (
        <div className="help-search__results">
          {results.length ? (
            <ul>
              {results.map((r) => (
                <li key={r.href + r.title}>
                  <Link href={r.href}>
                    <span className="tag">{r.type}</span>
                    <strong>{r.title}</strong>
                    <span className="help-search__snip">{r.text.slice(0, 130)}…</span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="help-search__empty">
              No hay resultados para “{q}”. Prueba con otra palabra o <Link href="/contact/">pregunta al equipo</Link>, que responde 24/7.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
