import Link from 'next/link';
import FaqAccordion from '@/components/FaqAccordion';
import { CtaBand, JsonLd, PageHero } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { allFaq, faqCategories } from '@/data/faq';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'IPTVPilot: preguntas frecuentes sobre IPTV en España';
const description =
  'IPTVPilot responde tus dudas: prueba gratuita, más de 50.000 canales, 4K, 1 a 3 pantallas, dispositivos, accesos Xtream, M3U y MAG, pago y reembolso en 5 días.';
const path = '/faq/';

export const metadata = buildMetadata({ title, description, path });

export default function FaqPage() {
  const crumbs = [{ name: 'Preguntas frecuentes', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'FAQPage' }), breadcrumbLd(crumbs), faqLd(allFaq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Preguntas frecuentes"
        title="Preguntas frecuentes sobre IPTVPilot: respuestas directas"
        lead="Las preguntas que más hacen los clientes, antes y después de suscribirse, agrupadas por tema. Las soluciones detalladas están en el [centro de ayuda](/support/)."
      >
        <nav aria-label="Temas de preguntas" className="chip-row">
          {faqCategories.map((c) => (
            <a key={c.id} href={`#${c.id}`} className="chip">{c.title}</a>
          ))}
        </nav>
      </PageHero>

      <section className="section">
        <div className="container faq-layout">
          {faqCategories.map((c, i) => (
            <div key={c.id} id={c.id} className="faq-group">
              <h2><span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span> {c.title}</h2>
              <FaqAccordion items={c.items} defaultOpen={-1} />
            </div>
          ))}
          <p className="muted">
            ¿Necesitas ayuda paso a paso? Cada dispositivo tiene su propia <Link href="/installation/">guía de instalación</Link>.
          </p>
        </div>
      </section>

      <CtaBand
        title="¿Tu pregunta no está aquí?"
        text="Una persona real responde por WhatsApp a cualquier hora, o usa el [formulario de contacto](/contact/)."
        primary={{ href: '/free-trial/', label: 'Pedir una prueba gratuita' }}
        whatsappMessage={whatsappMessages.general}
      />
    </>
  );
}
