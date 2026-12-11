import Link from 'next/link';
import Logo from './Logo';
import WhatsAppButton from './WhatsAppButton';
import { footerNav } from '@/data/navigation';
import { whatsappMessages } from '@/config/site';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
            <div className="container">
        <div className="footer-top">
          <div>
            <p className="footer-top__title">¿No sabes qué plan encaja en tu casa?</p>
            <p>Cuéntanos qué tele o dispositivo usas y qué canales no quieres perderte. Una persona del equipo te responde por WhatsApp a cualquier hora.</p>
          </div>
          <WhatsAppButton message={whatsappMessages.footer}>Escríbenos por WhatsApp</WhatsAppButton>
        </div>
        <div className="footer-main">
          <div className="footer-brand">
            <Logo />
            <p>
              <Link href="/">IPTVPilot</Link> es una suscripción IPTV para España con <Link href="/channels/">más de 50.000 canales en directo</Link> y más de 200.000 películas y series VOD en tu Smart TV, Firestick, móvil u ordenador. <Link href="/pricing/">Los planes empiezan en 22,90 €</Link> y el <Link href="/support/">equipo de ayuda</Link> está disponible día y noche.
            </p>
            <ul className="footer-region" aria-label="Zonas de servicio">
              <li>España</li>
              <li>Península</li>
              <li>Baleares y Canarias</li>
            </ul>
          </div>
          {footerNav.map((col) => (
            <nav key={col.title} className="footer-col" aria-label={`Enlaces de ${col.title}`}>
              <p className="footer-col__title">{col.title}</p>
              <ul>
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="footer-bottom">
          <p>© {year} IPTVPilot. Todos los derechos reservados.</p>
          <p>Los nombres de dispositivos, aplicaciones y canales pertenecen a sus propietarios y solo se citan para indicar compatibilidad.</p>
        </div>
      </div>
    </footer>
  );
}
