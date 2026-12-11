import Link from 'next/link';
import Icon from '@/components/Icon';
import HelpSearch from '@/components/HelpSearch';
import WhatsAppButton from '@/components/WhatsAppButton';
import { JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { helpCategories } from '@/data/help';
import { guides } from '@/data/guides';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'IPTVPilot: soporte IPTV 24/7 por WhatsApp';
const description =
  'IPTVPilot: soporte con soluciones para instalar, accesos Xtream y M3U, cortes, guía EPG, renovaciones y reembolsos, con personas reales por WhatsApp 24 horas.';
const path = '/support/';

export const metadata = buildMetadata({ title, description, path });

export default function HelpPage() {
  const crumbs = [{ name: 'Ayuda', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'CollectionPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Centro de ayuda"
        title="Soporte de IPTVPilot, a cualquier hora"
        lead="Busca entre todos los artículos de ayuda de IPTVPilot sobre instalación, acceso, reproducción y pagos. ¿Sigues atascado? Una persona real responde por WhatsApp las 24 horas."
      >
        <HelpSearch />
      </PageHero>

      <section className="section" aria-labelledby="topics-title">
        <div className="container">
          <SectionHead eyebrow="Temas" title="Ayuda por tema" id="topics-title" />
          <div className="grid grid--3">
            {helpCategories.map((c) => (
              <Link key={c.id} href={`/support/${c.id}/`} className="card card--hover help-cat">
                <div className="icon-badge"><Icon name={c.icon} /></div>
                <h3>{c.title}</h3>
                <p>{c.intro}</p>
                <ul className="help-cat__list">
                  {c.articles.slice(0, 3).map((a) => <li key={a.slug}>{a.title}</li>)}
                </ul>
                <span className="text-link">{c.articles.length} artículos <Icon name="arrow" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="guides-title">
        <div className="container">
          <SectionHead eyebrow="Guías de instalación" title="Una guía para cada dispositivo" id="guides-title">
            Cada dispositivo tiene su propio recorrido, desde conseguir el reproductor hasta el primer canal.
          </SectionHead>
          <ul className="pill-links">
            {guides.map((g) => (
              <li key={g.slug}><Link href={`/installation/${g.slug}/`}><Icon name={g.device.icon} /> {g.device.short}</Link></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="more-title">
        <div className="container">
          <div className="help-more">
            <div>
              <h2 id="more-title">¿Aún necesitas ayuda?</h2>
              <p>
                Mira las <Link href="/faq/">preguntas frecuentes</Link>, lee las largas <Link href="/blog/">guías del blog</Link> o envíanos el modelo de tu dispositivo y una foto de la pantalla. Esos dos datos aceleran la solución.
              </p>
            </div>
            <div className="btn-row">
              <WhatsAppButton message={whatsappMessages.support}>Escribir al soporte</WhatsAppButton>
              <Link href="/contact/" className="btn btn--secondary">Formulario de contacto</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
