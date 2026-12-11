import Link from 'next/link';
import Icon from '@/components/Icon';

export const metadata = {
  title: { absolute: 'IPTVPilot | Página no encontrada (404)' },
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="container not-found">
      <p className="not-found__code" aria-hidden="true">4<span><Icon name="tv" /></span>4</p>
      <h1>No hemos encontrado esa página</h1>
      <p className="lead">Puede que el enlace sea antiguo o tenga un error. Sigue desde una de estas páginas.</p>
      <div className="btn-row btn-row--center" style={{ marginTop: 28 }}>
        <Link href="/" className="btn btn--primary">Inicio de IPTVPilot <Icon name="arrow" /></Link>
        <Link href="/pricing/" className="btn btn--secondary">Precios</Link>
        <Link href="/support/" className="btn btn--ghost">Centro de ayuda</Link>
      </div>
    </section>
  );
}
