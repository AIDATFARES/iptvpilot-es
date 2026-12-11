'use client';

import { useEffect, useState } from 'react';
import Icon from './Icon';
import { whatsappUrl } from '@/lib/whatsapp';
import { facts, whatsappMessages } from '@/config/site';

const DISMISS_KEY = 'ip-wa-tip-closed';

/**
 * Floating WhatsApp button (all screen sizes) with a small dismissible tip.
 * The tip appears a few seconds after load and stays hidden for the rest of
 * the session once closed.
 */
export function FloatingWhatsApp() {
  const [tip, setTip] = useState(false);

  useEffect(() => {
    let dismissed = false;
    try {
      dismissed = sessionStorage.getItem(DISMISS_KEY) === '1';
    } catch {
      /* storage unavailable — just show the tip */
    }
    if (dismissed) return undefined;
    const t = setTimeout(() => setTip(true), 4000);
    return () => clearTimeout(t);
  }, []);

  const close = () => {
    setTip(false);
    try {
      sessionStorage.setItem(DISMISS_KEY, '1');
    } catch {
      /* ignore */
    }
  };

  const url = whatsappUrl(whatsappMessages.general);

  return (
    <div className="wa-float">
      {tip && (
        <div className="wa-float__tip" role="status">
          <a href={url} target="_blank" rel="noopener noreferrer" className="wa-float__tip-link">
            <span className="wa-float__tip-title">{facts.supportHours ? `En línea ${facts.supportHours}` : 'Escríbenos'}</span>
            <span className="wa-float__tip-text">
              ¿Necesitas ayuda con la instalación{facts.freeTrial ? ' o una prueba gratis' : ''}? Escríbenos por WhatsApp.
            </span>
          </a>
          <button type="button" className="wa-float__close" onClick={close} aria-label="Cerrar mensaje">
            <Icon name="close" />
          </button>
        </div>
      )}
      <a href={url} target="_blank" rel="noopener noreferrer" className="wa-float__btn" aria-label="Hablar con IPTVPilot por WhatsApp (se abre en una pestaña nueva)">
        <Icon name="whatsapp" />
      </a>
    </div>
  );
}
