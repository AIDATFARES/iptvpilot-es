import Link from 'next/link';
import Icon from '@/components/Icon';
import { ContactForm } from '@/components/Forms';
import WhatsAppButton from '@/components/WhatsAppButton';
import { JsonLd, PageHero } from '@/components/ui';
import { facts, site, whatsappMessages } from '@/config/site';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'IPTVPilot: contacto y ayuda por WhatsApp 24/7';
const description =
  'IPTVPilot: habla con una persona real por WhatsApp las 24 horas sobre la prueba gratuita, un canal concreto, la instalación, elegir plan o ser revendedor.';
const path = '/contact/';

export const metadata = buildMetadata({ title, description, path });

const expect = [
  { icon: 'clock', title: 'Cuándo respondemos', text: `El equipo está en línea ${facts.supportHours || 'siempre que puede'}, también fines de semana y festivos.` },
  { icon: 'search', title: 'Respuestas más rápidas', text: 'Muchas soluciones ya están escritas en el centro de ayuda y en las preguntas frecuentes.', href: '/support/', cta: 'Buscar en la ayuda' },
  { icon: 'doc', title: 'Qué enviarnos', text: 'El modelo de tu dispositivo, la app reproductora y una foto del error. Con esos tres datos, una respuesta suele bastar.' },
];

export default function ContactPage() {
  const crumbs = [{ name: 'Contacto', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'ContactPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Contacto"
        title="Contacta con IPTVPilot"
        lead="WhatsApp es la forma más rápida de hablar con IPTVPilot, de día o de noche. Pregunta por los [planes](/pricing/), comprueba un canal, pide una [prueba gratuita](/free-trial/) o recibe ayuda para [instalar](/installation/)."
      />

      <section className="section">
        <div className="container contact-grid">
          <ContactForm />
          <div className="contact-side">
            <div className="card contact-card contact-card--wa">
              <div className="icon-badge"><Icon name="whatsapp" /></div>
              <h2>Escríbenos por WhatsApp</h2>
              <p>Sin formulario. Empieza la conversación ahora.</p>
              <WhatsAppButton message={whatsappMessages.general} block>Escríbenos por WhatsApp</WhatsAppButton>
            </div>
            {site.contact.email && (
              <div className="card contact-card">
                <div className="icon-badge"><Icon name="mail" /></div>
                <h2>Correo electrónico</h2>
                <p><a href={`mailto:${site.contact.email}`}>{site.contact.email}</a></p>
              </div>
            )}
            {expect.map((e) => (
              <div key={e.title} className="card card--quiet contact-tip">
                <Icon name={e.icon} />
                <div>
                  <h3>{e.title}</h3>
                  <p>{e.text}</p>
                  {e.href && <Link href={e.href} className="text-link">{e.cta} <Icon name="arrow" /></Link>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
