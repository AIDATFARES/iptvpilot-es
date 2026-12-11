import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { deviceGroups } from '@/data/devices';
import { guides } from '@/data/guides';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'IPTVPilot: cómo instalar IPTV en tu tele o móvil';
const description =
  'IPTVPilot: guías para instalar IPTV en 10 dispositivos: Firestick, Smart TV Samsung y LG, Apple TV, MAG, móviles y ordenadores, con pasos Xtream, M3U y portal.';
const path = '/installation/';

export const metadata = buildMetadata({ title, description, path });

export default function InstallationIndex() {
  const crumbs = [{ name: 'Instalación', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'CollectionPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Guías de instalación"
        title="Instala IPTVPilot en cualquier dispositivo"
        lead="Elige el dispositivo en el que ves la tele y sigue su guía, desde descargar un reproductor hasta el primer canal. La mayoría de instalaciones lleva unos minutos. Si tu pantalla se ve distinta a los pasos, el equipo de IPTVPilot te guía por WhatsApp a cualquier hora, y el [centro de ayuda](/support/) cubre los errores habituales."
      />

      <section className="section">
        <div className="container">
          {deviceGroups.map((g) => {
            const items = guides.filter((gd) => gd.device.group === g.id);
            if (!items.length) return null;
            return (
              <div key={g.id} className="device-group">
                <h2>{g.label}</h2>
                <div className="device-grid">
                  {items.map((gd, i) => (
                    <Reveal key={gd.slug} delay={(i % 4) * 0.05}>
                      <Link href={`/installation/${gd.slug}/`} className="device-card">
                        <div className="icon-badge"><Icon name={gd.device.icon} /></div>
                        <h3>{gd.device.name}</h3>
                        <p>{gd.steps.length} pasos · {gd.device.store ? gd.device.store : 'Acceso por portal, sin app que instalar'}</p>
                        <span className="text-link">Abrir la guía <Icon name="arrow" /></span>
                      </Link>
                    </Reveal>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="Antes de empezar" title="Tres cosas que debes tener a mano" />
          <div className="grid grid--3">
            <div className="card">
              <div className="icon-badge"><Icon name="doc" /></div>
              <h3>Tu acceso</h3>
              <p>Te lo enviamos cuando empieza tu plan o tu prueba: un <Link href="/support/getting-started/#login-details">acceso Xtream Codes o un enlace M3U</Link>, o la dirección de un portal MAG.</p>
            </div>
            <div className="card">
              <div className="icon-badge"><Icon name="wifi" /></div>
              <h3>Una conexión estable</h3>
              <p>
                Cuenta con unos 10 Mbps por pantalla Full HD y 25 Mbps o más para 4K. Un cable gana al wifi, como muestra la <Link href="/blog/cortes-iptv-solucion/">guía de cortes</Link>.
              </p>
            </div>
            <div className="card">
              <div className="icon-badge"><Icon name="play" /></div>
              <h3>Una app reproductora</h3>
              <p>Cuando <Link href="/order/">pides</Link> o solicitas una <Link href="/free-trial/">prueba gratuita</Link>, te indicamos un reproductor que encaje con tu equipo.</p>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        title="¿Prefieres una guía que te conteste?"
        text="Envía el modelo de tu dispositivo desde la [página de contacto](/contact/) y una persona del equipo te acompaña pantalla a pantalla."
        primary={{ href: '/pricing/', label: 'Ver los planes' }}
        whatsappMessage={whatsappMessages.support}
        whatsappLabel="Instalarlo juntos"
      />
    </>
  );
}
