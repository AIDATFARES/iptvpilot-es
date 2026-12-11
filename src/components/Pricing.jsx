'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import { pricingConfig } from '@/config/pricing';
import { whatsappMessages } from '@/config/site';
import { activeDurations, formatMoney, getDiscount, getPrice, planFeatures, savingsVsShortest } from '@/lib/pricing';
import { whatsappUrl } from '@/lib/whatsapp';

const screensLabel = (n) => `${n} ${n > 1 ? 'pantallas' : 'pantalla'}`;
const audience = { 1: 'Solo yo', 2: 'Pareja', 3: 'Toda la casa' };

/**
 * Accessible segmented control (radiogroup, arrow keys move the choice).
 * @param {{ label: string, options: {value: any, label: string, sub?: string}[], value: any, onChange: Function, name: string }} props
 */
export function Segmented({ label, options, value, onChange, name }) {
  const idx = options.findIndex((o) => o.value === value);
  const refs = useRef([]);
  const onKey = (e) => {
    if (!['ArrowRight', 'ArrowLeft', 'ArrowUp', 'ArrowDown'].includes(e.key)) return;
    e.preventDefault();
    const dir = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : -1;
    const next = (idx + dir + options.length) % options.length;
    onChange(options[next].value);
    refs.current[next]?.focus();
  };
  return (
    <div className="seg" role="radiogroup" aria-label={label} onKeyDown={onKey} style={{ '--index': idx, '--count': options.length }} data-name={name}>
      <span className="seg__thumb" aria-hidden="true" />
      {options.map((o, i) => (
        <button
          key={String(o.value)}
          ref={(el) => (refs.current[i] = el)}
          type="button"
          role="radio"
          aria-checked={value === o.value}
          tabIndex={value === o.value ? 0 : -1}
          onClick={() => onChange(o.value)}
        >
          <span className="seg__label">{o.label}</span>
          {o.sub && <span className="seg__sub">{o.sub}</span>}
        </button>
      ))}
    </div>
  );
}

function useUrlSync(enabled, devices, setDevices, duration, setDuration) {
  useEffect(() => {
    if (!enabled) return;
    const p = new URLSearchParams(window.location.search);
    const d = Number(p.get('devices'));
    const plan = p.get('plan');
    if (pricingConfig.deviceOptions.includes(d)) setDevices(d);
    if (plan && activeDurations().some((x) => x.id === plan)) setDuration?.(plan);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled]);
  useEffect(() => {
    if (!enabled) return;
    const url = new URL(window.location.href);
    url.searchParams.set('devices', String(devices));
    if (duration) url.searchParams.set('plan', duration);
    window.history.replaceState(null, '', url);
  }, [enabled, devices, duration]);
}

function PlanCard({ duration, devices, highlighted, badge, heading: H = 'h3' }) {
  const { price } = getPrice(devices, duration.id);
  const discount = getDiscount(devices, duration.id);
  const formatted = formatMoney(price);
  const perMonth = price != null ? formatMoney(price / duration.months) : null;
  const saving = savingsVsShortest(devices, duration.id);
  const wa = formatted ? whatsappMessages.planPrice(duration.label, devices, formatted) : whatsappMessages.plan(duration.label, devices);
  const perks = [
    `${screensLabel(devices)} a la vez`,
    'Más de 50.000 canales en directo',
    'Más de 200.000 películas y series VOD',
    'Calidad 4K y Full HD',
    'Guía de programación EPG',
    'Smart TV, Firestick, móvil y PC',
    'Prueba gratis si la pides',
    'Reembolso en 5 días',
    'Soporte 24/7 por WhatsApp',
  ];

  return (
    <article className={`plan-card${highlighted ? ' plan-card--star' : ''}`} aria-label={`Plan de ${duration.label}, ${screensLabel(devices)}`}>
      <header className="plan-card__head">
        <H className="plan-card__name">{duration.label}</H>
        {badge && <span className="plan-card__badge">{badge}</span>}
      </header>
      <div className="plan-card__money">
        <span className="plan-card__amount">{formatted ?? 'A consultar'}</span>
        {discount && <s className="plan-card__was">{formatMoney(discount.compareAt)}</s>}
      </div>
      {perMonth && <p className="plan-card__pm">{perMonth} al mes, pago único</p>}
      <div className="plan-card__tags">
        {discount && <span className="tag">Un 10 % menos, ahorras {formatMoney(discount.saved)}</span>}
        {!discount && saving && <span className="tag">Ahorras un {saving.pct} % frente al plan de {saving.baseMonths} meses</span>}
        {!discount && !saving && <span className="tag">Primer pago más bajo</span>}
      </div>
      <ul className="plan-card__perks">
        {perks.map((p) => (
          <li key={p}><Icon name="check" /> {p}</li>
        ))}
      </ul>
      <a className={`btn ${highlighted ? 'btn--primary' : 'btn--secondary'} btn--block`} href={whatsappUrl(wa)} target="_blank" rel="noopener noreferrer">
        <Icon name="whatsapp" /> Pedir {duration.label}<span className="sr-only"> con {screensLabel(devices)} por WhatsApp (se abre en una pestaña nueva)</span>
      </a>
      <Link href={`/order/?plan=${duration.id}&devices=${devices}`} className="plan-card__order">
        Usar el formulario de pedido<span className="sr-only"> para {duration.label}, {screensLabel(devices)}</span>
      </Link>
    </article>
  );
}

/** Three plan cards side by side, with a screens switch above. */
export default function Pricing({ syncUrl = false, planHeading = 'h3' }) {
  const [devices, setDevices] = useState(pricingConfig.defaultDevices);
  const durations = activeDurations();
  useUrlSync(syncUrl, devices, setDevices);

  return (
    <div className="cards-wrap">
      <div className="rows-switch">
        <span className="rows-switch__label"><Icon name="screens" /> ¿Precios para cuántas pantallas?</span>
        <Segmented
          name="plan-screens"
          label="Mostrar precios para"
          value={devices}
          onChange={setDevices}
          options={pricingConfig.deviceOptions.map((n) => ({ value: n, label: screensLabel(n) }))}
        />
      </div>
      <p className="sr-only" aria-live="polite">Precios para {screensLabel(devices)}.</p>
      <div className="plan-cards">
        {durations.map((d) => (
          <PlanCard
            key={d.id}
            duration={d}
            devices={devices}
            highlighted={pricingConfig.highlightedDuration === d.id}
            badge={pricingConfig.badges[d.id]}
            heading={planHeading}
          />
        ))}
      </div>
    </div>
  );
}
