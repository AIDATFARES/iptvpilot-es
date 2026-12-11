import Link from 'next/link';
import { DeviceCard } from '@/components/Sections';
import Reveal from '@/components/Reveal';
import { CtaBand, JsonLd, PageHero } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { deviceGroups, supportedDevices } from '@/data/devices';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'IPTVPilot: IPTV en Smart TV, Firestick y móvil';
const description =
  'IPTVPilot funciona en Firestick, Smart TV Samsung y LG, Android TV, Apple TV, cajas MAG, iPhone, Android, Windows y Mac, con acceso Xtream, M3U o portal MAG.';
const path = '/devices/';

export const metadata = buildMetadata({ title, description, path });

export default function DevicesPage() {
  const crumbs = [{ name: 'Dispositivos', path }];
  const list = supportedDevices();
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Dispositivos compatibles"
        title="Dispositivos en los que funciona IPTVPilot"
        lead="IPTVPilot se reproduce dentro de apps reproductoras, así que casi cualquier tele, stick, caja, móvil, tablet u ordenador reciente puede ejecutarlo. Busca tu dispositivo, mira qué tienda de apps usa y abre su [guía de instalación](/installation/). Un plan los cubre todos; el número de pantallas fija cuántos reproducen a la vez."
      />
      <section className="section">
        <div className="container">
          {deviceGroups.map((g) => {
            const items = list.filter((d) => d.group === g.id);
            if (!items.length) return null;
            return (
              <div key={g.id} className="device-group">
                <h2>{g.label}</h2>
                <div className="device-grid">
                  {items.map((d, i) => (
                    <Reveal key={d.slug} delay={(i % 4) * 0.05}>
                      <DeviceCard device={d} />
                    </Reveal>
                  ))}
                </div>
              </div>
            );
          })}
          <p className="muted" style={{ marginTop: 40 }}>
            ¿Falta tu dispositivo? Cualquier equipo que ejecute un reproductor capaz de leer Xtream Codes o una lista M3U debería funcionar. <Link href="/contact/">Pregunta al equipo</Link> antes de pedir, o lee cómo funcionan los <Link href="/support/getting-started/#login-details">tipos de acceso</Link>.
          </p>
        </div>
      </section>
      <CtaBand
        title="¿No sabes qué dispositivo elegir?"
        text="Dile al [equipo de IPTVPilot](/contact/) qué tienes conectado a tu tele y te sugerimos la opción más fluida. La [ayuda de acceso](/support/getting-started/#login-details) también compara las opciones."
        primary={{ href: '/installation/', label: 'Ver las guías de instalación' }}
        whatsappMessage={whatsappMessages.support}
      />
    </>
  );
}
