import Link from 'next/link';
import Icon from '@/components/Icon';
import FaqAccordion from '@/components/FaqAccordion';
import Reveal from '@/components/Reveal';
import WhatsAppButton from '@/components/WhatsAppButton';
import { PackPicker, ProfitCalculator } from '@/components/ResellerTools';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { resellerConfig } from '@/config/pricing';
import { whatsappMessages } from '@/config/site';
import { resellerFaq } from '@/data/faq';
import { formatMoney } from '@/lib/pricing';
import { whatsappUrl } from '@/lib/whatsapp';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'IPTVPilot: panel de revendedores y créditos IPTV';
const description =
  'IPTVPilot para revendedores: paquetes de créditos desde 360 €, panel personal y tus propios precios. Revende más de 50.000 canales en 4K con apoyo 24/7.';
const path = '/reseller/';

export const metadata = buildMetadata({ title, description, path });

const panelFeatures = [
  { icon: 'users', title: 'Crear líneas de clientes', text: 'Añade un cliente en pocos clics, elige duración y pantallas y entrégale el acceso.' },
  { icon: 'clock', title: 'Renovar con tiempo', text: 'Amplía las líneas activas antes de que caduquen para que los clientes nunca pierdan un canal.' },
  { icon: 'doc', title: 'Todos los tipos de acceso', text: 'Emite Xtream Codes, un enlace M3U o un portal MAG, según necesite el dispositivo del cliente.' },
  { icon: 'coins', title: 'Saldo de créditos', text: 'Mira cuántos créditos te quedan y cuánto costará una línea nueva antes de abrirla.' },
  { icon: 'gift', title: 'Líneas de prueba', text: 'Ofrece a tus clientes potenciales una prueba corta antes de pagar, como hacemos con los clientes directos.' },
  { icon: 'chat', title: 'Apoyo del equipo', text: 'Escribe al equipo de IPTVPilot por WhatsApp 24/7 para lo que el panel no cubra.' },
];

const creditCards = [
  { months: 3, label: 'Línea de 3 meses' },
  { months: 6, label: 'Línea de 6 meses' },
  { months: 12, label: 'Línea de 12 meses' },
];

const startSteps = [
  { title: 'Pide una demo', text: 'Mira el panel funcionando y haz tus preguntas antes de gastar nada.' },
  { title: 'Elige un paquete de créditos', text: 'Escoge un paquete más abajo y envía la solicitud por WhatsApp.' },
  { title: 'Recibe el acceso al panel', text: 'Confirmamos el pago y te enviamos tu acceso de revendedor.' },
  { title: 'Abre la primera línea', text: 'Crea una línea de cliente, comparte los datos y envía al cliente a las guías de instalación gratuitas.' },
];

export default function ResellerPage() {
  const crumbs = [{ name: 'Revendedores', path }];
  const packs = resellerConfig.packages;
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs), faqLd(resellerFaq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Programa de revendedores"
        title="Revende IPTV con IPTVPilot"
        lead="Como revendedor de IPTVPilot recibes un panel personal y un saldo de créditos. Abres líneas de clientes, las renuevas y fijas el precio que cobras. Tus clientes reciben los mismos más de 50.000 canales, emisiones 4K y [guías de instalación](/installation/) que los clientes directos."
      >
        <div className="btn-row">
          <a href="#packs" className="btn btn--primary">Ver paquetes de créditos <Icon name="arrow" /></a>
          <WhatsAppButton message={whatsappMessages.resellerDemo} variant="outline">Pedir una demo del panel</WhatsAppButton>
        </div>
      </PageHero>

      <section className="section" aria-labelledby="how-title">
        <div className="container">
          <SectionHead eyebrow="Cómo funciona" title="Cómo se convierten los créditos en líneas de clientes" id="how-title">
            {resellerConfig.creditMeaning}. Los créditos salen de tu saldo cuando abres o renuevas una línea, así que conoces tu coste antes de cada venta.
          </SectionHead>
          <div className="grid grid--3">
            {creditCards.map((r) => (
              <div key={r.months} className="card">
                <h3>{r.label}</h3>
                <ul className="check-list">
                  {[1, 2, 3].map((n) => (
                    <li key={n}><Icon name="check" /> <span><strong>{r.months * n} créditos</strong> para {n} {n > 1 ? 'pantallas' : 'pantalla'}</span></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt" id="packs" aria-labelledby="packs-title">
        <div className="container">
          <SectionHead eyebrow="Paquetes de créditos" title="Elige tu saldo inicial" id="packs-title">
            Los paquetes grandes bajan el precio por crédito. Cada paquete se confirma y se paga en el chat de WhatsApp.
          </SectionHead>
          <PackPicker />
          <div className="grid grid--5 pack-cards" style={{ marginTop: 32 }}>
            {packs.map((p) => (
              <div key={p.credits} className="card pack-card">
                <h3>{p.credits} créditos</h3>
                <p className="pack-card__price">{formatMoney(p.price)}</p>
                <p className="muted">{formatMoney(Math.round((p.price / p.credits) * 100) / 100)} por crédito</p>
                <a className="text-link" href={whatsappUrl(whatsappMessages.reseller(p.credits, formatMoney(p.price)))} target="_blank" rel="noopener noreferrer">
                  Comprar por WhatsApp<span className="sr-only">: {p.credits} créditos (se abre en una pestaña nueva)</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="calculator" aria-labelledby="calc-title">
        <div className="container">
          <SectionHead eyebrow="Calculadora de beneficio" title="Estima tu margen" id="calc-title">
            Indica cuántos clientes de una pantalla esperas y el precio mensual que quieres cobrar. Las cifras se actualizan mientras escribes.
          </SectionHead>
          <ProfitCalculator />
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="panel-title">
        <div className="container">
          <SectionHead eyebrow="Tu panel" title="Qué te permite hacer el panel" id="panel-title" />
          <div className="grid grid--3">
            {panelFeatures.map((f, i) => (
              <Reveal key={f.title} delay={(i % 3) * 0.05}>
                <div className="card card--hover">
                  <div className="icon-badge"><Icon name={f.icon} /></div>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="start-title">
        <div className="container">
          <SectionHead eyebrow="Primeros pasos" title="De la demo al primer cliente en cuatro pasos" id="start-title" />
          <ol className="mini-steps mini-steps--row">
            {startSteps.map((s, i) => (
              <li key={s.title}>
                <span className="mini-steps__n" aria-hidden="true">{i + 1}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="muted" style={{ marginTop: 28 }}>
            Tus clientes pueden usar gratis las <Link href="/installation/">guías de instalación</Link> públicas y el <Link href="/support/">centro de ayuda</Link>. ¿Compras solo para tu casa? Los <Link href="/pricing/">planes normales</Link> te convienen más.
          </p>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="rfaq-title">
        <div className="container" style={{ maxWidth: 880 }}>
          <SectionHead eyebrow="Preguntas de revendedores" title="Lo que nos preguntan los revendedores" id="rfaq-title" />
          <FaqAccordion items={resellerFaq} />
        </div>
      </section>

      <CtaBand
        title="Empieza tu negocio de IPTV"
        text="Pide una demo o compra tu primer paquete de créditos por WhatsApp. Respondemos de día y de noche."
        primary={{ href: '#packs', label: 'Elegir un paquete de créditos' }}
        whatsappMessage={whatsappMessages.reseller()}
        whatsappLabel="Hablar con el equipo de revendedores"
      />
    </>
  );
}
