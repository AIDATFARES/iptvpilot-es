import Link from 'next/link';
import Icon from '@/components/Icon';
import FaqAccordion from '@/components/FaqAccordion';
import { TrialForm } from '@/components/Forms';
import { JsonLd, PageHero } from '@/components/ui';
import { trialFaq } from '@/data/faq';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'IPTVPilot: prueba IPTV gratis y sin tarjeta';
const description =
  'IPTVPilot: prueba gratis la mejor suscripción IPTV, con más de 50.000 canales y más de 200.000 películas y series VOD en 4K, en tu propia tele y sin tarjeta.';
const path = '/free-trial/';

export const metadata = buildMetadata({ title, description, path });

const how = [
  { icon: 'doc', title: 'Rellena el formulario', text: 'Tu dispositivo, tu reproductor y los canales que quieres comprobar. Lleva un minuto.' },
  { icon: 'whatsapp', title: 'Pulsa enviar', text: 'WhatsApp se abre con tus respuestas escritas. Solo tienes que enviarlas.' },
  { icon: 'play', title: 'Mira y decide', text: 'Respondemos con el acceso de prueba. Valora la imagen en tu pantalla y con tu línea.' },
];

export default function FreeTrialPage() {
  const crumbs = [{ name: 'Prueba gratis', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs), faqLd(trialFaq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Prueba gratis"
        title="Prueba IPTVPilot gratis en tu propia tele"
        lead="La prueba que importa ocurre en tu salón: tu tele, tu internet y los canales que de verdad ves. IPTVPilot ofrece una prueba gratuita si la pides, sin tarjeta y sin compromiso. Elige un [plan](/pricing/) después solo si te funciona."
      />
      <section className="section">
        <div className="container trial-layout">
          <TrialForm />
          <aside className="trial-aside" aria-label="Cómo funciona la prueba gratuita">
            <h2 className="heading-style trial-aside__title">Tu prueba en tres pasos</h2>
            <ol className="mini-steps">
              {how.map((h, i) => (
                <li key={h.title}>
                  <span className="mini-steps__n" aria-hidden="true">{i + 1}</span>
                  <div>
                    <h3>{h.title}</h3>
                    <p>{h.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="card card--quiet">
              <p><Icon name="info" width="18" height="18" style={{ display: 'inline', verticalAlign: '-3px' }} /> Para sacar más de la prueba, echa antes un vistazo a la <Link href="/blog/elegir-plan-iptv/">guía para elegir plan</Link> y a la <Link href="/installation/">guía de instalación</Link> de tu dispositivo.</p>
            </div>
          </aside>
        </div>
      </section>
      <section className="section section--alt" aria-labelledby="tfaq-title">
        <div className="container faq-split">
          <div className="section-head">
            <span className="eyebrow">Sobre la prueba</span>
            <h2 id="tfaq-title">Preguntas sobre la prueba gratuita</h2>
            <p>¿Algo más que preguntar? <Link href="/contact/">Escribe al equipo</Link> cuando quieras.</p>
          </div>
          <FaqAccordion items={trialFaq} />
        </div>
      </section>
    </>
  );
}
