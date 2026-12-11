import Link from 'next/link';
import Icon from '@/components/Icon';
import Pricing from '@/components/Pricing';
import FaqAccordion from '@/components/FaqAccordion';
import Reveal from '@/components/Reveal';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CtaBand, JsonLd, PageHero, RichText, SectionHead } from '@/components/ui';
import { resellerConfig } from '@/config/pricing';
import { whatsappMessages } from '@/config/site';
import { pricingFaq } from '@/data/faq';
import { promises } from '@/data/content';
import { formatMoney } from '@/lib/pricing';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, serviceLd, webPageLd } from '@/lib/jsonld';

const title = 'IPTVPilot: planes IPTV desde 22,90 € (3, 6 o 12 meses)';
const description =
  'IPTVPilot: precios de la mejor suscripción IPTV desde 22,90 €, con más de 50.000 canales y 200.000 películas y series VOD en 4K, 1 a 3 pantallas.';
const path = '/pricing/';

export const metadata = buildMetadata({ title, description, path });

export default function PricingPage() {
  const crumbs = [{ name: 'Precios', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs), serviceLd(), faqLd(pricingFaq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Precios"
        title="Precios de IPTVPilot: tres planes y hasta tres pantallas"
        lead="Todos los planes de IPTVPilot incluyen los mismos más de 50.000 [canales en directo](/channels/), la videoteca de más de 200.000 títulos VOD, 4K y Full HD, la guía EPG y ayuda 24/7 por WhatsApp. Solo eliges la duración y el número de pantallas, y los planes largos salen más baratos al mes."
      />

      <section className="section" id="all-plans" aria-labelledby="all-title">
        <div className="container">
          <SectionHead eyebrow="Elige un plan" title="Escoge duración y pantallas" id="all-title">
            Usa el selector para cambiar el número de pantallas y todos los precios se actualizan. Un plan de 2 pantallas cuesta un 10 % menos que dos planes de 1 pantalla.
          </SectionHead>
          <Pricing syncUrl planHeading="h3" />
        </div>
      </section>

      <section className="section section--alt" id="trial" aria-labelledby="inc-title">
        <div className="container split split--top">
          <div>
            <SectionHead eyebrow="Antes de pagar" title="Pruébalo gratis y luego decide" id="inc-title">
              Dile al equipo tu dispositivo y tus canales imprescindibles y el acceso de prueba llega por WhatsApp. Sin tarjeta y sin compromiso. ¿Sigues comparando? Nuestra [guía para elegir plan](/blog/elegir-plan-iptv/) explica cómo decidir.
            </SectionHead>
            <div className="btn-row">
              <Link href="/free-trial/" className="btn btn--primary">Pedir una prueba gratuita <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.freeTrial} variant="outline">Preguntar por WhatsApp</WhatsAppButton>
            </div>
          </div>
          <div className="grid promises promises--stack">
            {promises.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.05} className="promise">
                <Icon name={p.icon} />
                <div>
                  <h3>{p.title}</h3>
                  <p><RichText text={p.text} selfPath={path} /></p>
                </div>
              </Reveal>
            ))}
            <div className="promise promise--link">
              <Icon name="coins" />
              <div>
                <h3>¿Vendes a tus propios clientes?</h3>
                <p>El <Link href="/reseller/">programa de revendedores</Link> usa paquetes de créditos desde {formatMoney(resellerConfig.packages[0].price)} en lugar de planes al público.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="pfaq-title">
        <div className="container faq-split">
          <SectionHead eyebrow="Preguntas frecuentes" title="Dudas sobre planes y pago" id="pfaq-title">
            ¿Necesitas algo más? Las [preguntas frecuentes completas](/faq/) tratan también dispositivos, instalación y soporte.
          </SectionHead>
          <FaqAccordion items={pricingFaq} />
        </div>
      </section>

      <CtaBand
        title="¿Dudas entre dos planes?"
        text="Cuéntanos quién ve la tele y en qué, y te indicamos el adecuado. O empieza con una [prueba gratuita](/free-trial/)."
        primary={{ href: '/order/', label: 'Abrir el formulario de pedido' }}
        whatsappMessage={whatsappMessages.general}
      />
    </>
  );
}
