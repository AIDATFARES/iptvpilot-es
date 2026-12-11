'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import Icon from './Icon';
import { pricingConfig } from '@/config/pricing';
import { facts } from '@/config/site';
import { supportedDevices } from '@/data/devices';
import { activeDurations, formatMoney, getPrice } from '@/lib/pricing';
import { whatsappUrl } from '@/lib/whatsapp';

/**
 * Order request form. Collects plan, devices, device type and name, then opens
 * a prefilled WhatsApp message. It does NOT take payment or activate anything.
 */
export default function OrderForm() {
  const durations = activeDurations();
  const deviceList = supportedDevices();
  const [plan, setPlan] = useState(durations[0]?.id);
  const [devices, setDevices] = useState(pricingConfig.defaultDevices);
  const [deviceType, setDeviceType] = useState('');
  const [name, setName] = useState('');
  const [note, setNote] = useState('');
  const [errors, setErrors] = useState({});
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const qp = p.get('plan');
    const qd = Number(p.get('devices'));
    if (durations.some((d) => d.id === qp)) setPlan(qp);
    if (pricingConfig.deviceOptions.includes(qd)) setDevices(qd);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const duration = durations.find((d) => d.id === plan);
  const price = formatMoney(getPrice(devices, plan).price);

  const onSubmit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!deviceType) errs.deviceType = 'Elige el dispositivo en el que verás la tele.';
    if (name.trim().length < 2) errs.name = 'Escribe tu nombre, por favor.';
    setErrors(errs);
    if (Object.keys(errs).length) {
      document.getElementById(errs.deviceType ? 'order-device-legend' : 'order-name')?.focus();
      return;
    }
    const msg = [
      'Hola IPTVPilot, quiero contratar una suscripción.',
      '',
      `Plan: ${duration.label}`,
      `Pantallas a la vez: ${devices}`,
      `Dispositivo principal: ${deviceType}`,
      price ? `Precio publicado: ${price}` : null,
      `Nombre: ${name.trim()}`,
      note.trim() ? `Nota: ${note.trim()}` : null,
      '',
      'Confírmame el total, cómo puedo pagar y cuál es el siguiente paso.',
    ]
      .filter((l) => l !== null)
      .join('\n');
    window.open(whatsappUrl(msg), '_blank', 'noopener,noreferrer');
    setOpened(true);
  };

  return (
    <form className="order-layout" onSubmit={onSubmit} noValidate>
      <div>
        <fieldset className="card order-step">
          <legend className="order-step__head">
            <span className="step__n" aria-hidden="true">1</span>
            <h2>¿Cuánto tiempo quieres contratar?</h2>
          </legend>
          <div className="option-grid">
            {durations.map((d) => {
              const p = formatMoney(getPrice(devices, d.id).price);
              return (
                <label key={d.id} className="option">
                  <input type="radio" name="plan" value={d.id} checked={plan === d.id} onChange={() => setPlan(d.id)} />
                  <span className="option__title">{d.label}</span>
                  <span className="option__sub">{p ?? 'Precio a consultar'}</span>
                </label>
              );
            })}
          </div>
        </fieldset>

        <fieldset className="card order-step">
          <legend className="order-step__head">
            <span className="step__n" aria-hidden="true">2</span>
            <h2>¿Cuántas pantallas a la vez?</h2>
          </legend>
          <div className="option-grid">
            {pricingConfig.deviceOptions.map((n) => (
              <label key={n} className="option">
                <input type="radio" name="devices" value={n} checked={devices === n} onChange={() => setDevices(n)} />
                <span className="option__title">{n} {n > 1 ? 'pantallas' : 'pantalla'}</span>
                <span className="option__sub">{n} {n > 1 ? 'conexiones simultáneas' : 'conexión simultánea'}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="card order-step" aria-describedby={errors.deviceType ? 'order-device-err' : undefined}>
          <legend className="order-step__head" id="order-device-legend" tabIndex={-1}>
            <span className="step__n" aria-hidden="true">3</span>
            <h2>¿Qué dispositivo usarás más?</h2>
          </legend>
          <div className="option-grid">
            {deviceList.map((d) => (
              <label key={d.slug} className="option">
                <input type="radio" name="deviceType" value={d.name} checked={deviceType === d.name} onChange={() => setDeviceType(d.name)} />
                <span className="option__title">{d.short}</span>
              </label>
            ))}
            <label className="option">
              <input type="radio" name="deviceType" value="Otro dispositivo" checked={deviceType === 'Otro dispositivo'} onChange={() => setDeviceType('Otro dispositivo')} />
              <span className="option__title">Otro</span>
            </label>
          </div>
          {errors.deviceType && <p id="order-device-err" className="field__error" style={{ marginTop: 12 }}>{errors.deviceType}</p>}
        </fieldset>

        <fieldset className="card order-step">
          <legend className="order-step__head">
            <span className="step__n" aria-hidden="true">4</span>
            <h2>Tus datos</h2>
          </legend>
          <div className="form">
            <div className="field">
              <label htmlFor="order-name">Tu nombre <span className="req" aria-hidden="true">*</span></label>
              <input
                id="order-name"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? 'order-name-err' : undefined}
                required
              />
              {errors.name && <span id="order-name-err" className="field__error">{errors.name}</span>}
            </div>
            <div className="field">
              <label htmlFor="order-note">¿Algo que debamos saber? (opcional)</label>
              <textarea id="order-note" value={note} onChange={(e) => setNote(e.target.value)} maxLength={500} placeholder="p. ej. canales que quieres comprobar, modelo de tu tele" />
            </div>
          </div>
        </fieldset>
      </div>

      <aside className="card order-summary" aria-label="Resumen del pedido">
        <h2 style={{ fontSize: '1.2rem' }}>Tu pedido</h2>
        <dl>
          <dt>Plan</dt>
          <dd>{duration?.label}</dd>
          <dt>Pantallas</dt>
          <dd>{devices}</dd>
          <dt>Dispositivo</dt>
          <dd>{deviceType ? deviceList.find((d) => d.name === deviceType)?.short || 'Otro' : '—'}</dd>
          <dt>Precio</dt>
          <dd>{price ?? 'A consultar'}</dd>
        </dl>
        <button type="submit" className="btn btn--wa btn--lg btn--block">
          <Icon name="whatsapp" /> Enviar el pedido por WhatsApp
        </button>
        <p className="form__note" style={{ marginTop: 14 }} aria-live="polite">
          {opened
            ? 'WhatsApp se ha abierto con tu pedido escrito. Pulsa enviar y una persona del equipo te dirá cuál es el siguiente paso.'
            : `En esta web no se cobra nada. El equipo confirma contigo por WhatsApp el precio${facts.paymentMethods.length ? '' : ', cómo pagar'} y la activación.`}
        </p>
        {facts.paymentMethods.length > 0 && <p className="form__note">Métodos de pago aceptados: {facts.paymentMethods.join(', ')}.</p>}
        <p className="form__note">
          Antes de pedir, lee la <Link href="/refund-policy/">política de reembolso</Link> y los <Link href="/terms-of-service/">términos</Link>.
        </p>
      </aside>
    </form>
  );
}
