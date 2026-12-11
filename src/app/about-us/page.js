import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { highlights } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'IPTVPilot: quiénes somos, IPTV en 4K para España';
const description =
  'IPTVPilot: quiénes somos, cómo funciona nuestro IPTV en 4K para España con más de 50.000 canales, prueba gratuita, planes claros y ayuda 24/7 por WhatsApp.';
const path = '/about-us/';

export const metadata = buildMetadata({ title, description, path });

const values = [
  { icon: 'doc', title: 'Información clara', text: 'Los precios, las guías de instalación y las [políticas](/terms-of-service/) son públicos, para que decidas con todos los datos delante.' },
  { icon: 'devices', title: 'Tu propio equipo', text: 'El servicio funciona en [dispositivos que ya tienes](/devices/), desde un Fire TV Stick hasta un MacBook.' },
  { icon: 'guide', title: 'Una guía por dispositivo', text: 'Cada [guía de instalación](/installation/) trata un solo dispositivo, así lees solo los pasos que te afectan.' },
  { icon: 'chat', title: 'Respuestas de personas', text: 'Tu mensaje llega a alguien del equipo que mira tu instalación real. Empieza desde la [página de contacto](/contact/).' },
];

export default function AboutPage() {
  const crumbs = [{ name: 'Sobre nosotros', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'AboutPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Sobre nosotros"
        title="Sobre IPTVPilot"
        lead="IPTVPilot es un [servicio IPTV en 4K](/features/) para quien quiere tele en directo, deporte y cine sin contrato de cable, sin parabólica y sin conocimientos técnicos."
      />

      <section className="section">
        <div className="container split">
          <div className="split__media">
            <div className="media-frame">
              <Image src="/images/sections/ip-world-reel.webp" alt="Ilustración de un globo con canales de todo el mundo para ver la tele en España con IPTVPilot" width={1200} height={800} sizes="(max-width: 900px) 100vw, 560px" />
            </div>
          </div>
          <div className="prose">
            <h2>Qué hacemos</h2>
            <p>
              Llevamos canales en directo y una videoteca VOD a tu casa por internet, hasta en 4K. Añades una app reproductora a un <Link href="/devices/">dispositivo que ya tienes</Link>, escribes el acceso que te enviamos y la lista aparece ordenada por tipo y país.
            </p>
            <h2>La idea detrás del nombre</h2>
            <p>
              Un piloto te lleva de un sitio a otro sin que tengas que tocar los mandos. La marca se escribe IPTVPilot, aunque mucha gente la busca como IPTV Pilot o IptvPilot, y las tres llevan aquí. La idea es la misma: la mayoría de hogares ve la tele en varias pantallas y nadie quiere un manual para hacerlo. Por eso mantenemos <Link href="/pricing/">planes fáciles de leer</Link>, ofrecemos una <Link href="/free-trial/">prueba gratuita</Link> antes de comprometerte y explicamos cada paso con palabras sencillas.
            </p>
          </div>
        </div>
      </section>

      <section className="specs" aria-label="IPTVPilot en cifras">
        <ul className="specs__list">
          {highlights.map((h) => (
            <li key={h.label}>
              <Icon name={h.icon} />
              <span><strong>{h.value}</strong> <span>{h.label}</span></span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="Cómo trabajamos" title="Cuatro costumbres que mantenemos" />
          <CardGrid items={values} cols={4} />
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <h2>Hecho para ver la tele en España</h2>
          <p>
            Atendemos a espectadores de España, con canales generalistas y deportivos junto a paquetes del resto del mundo. ¿Buscas algo concreto? Mira la <Link href="/channels/">página de canales</Link> o envíanos tu lista de deseos.
          </p>
          <h2>Una vía para revendedores</h2>
          <p>
            Los vendedores independientes pueden ofrecer el servicio a sus propios clientes con el <Link href="/reseller/">programa de revendedores</Link>, con un panel personal y paquetes de créditos con precio por volumen.
          </p>
          <h2>Respeto a los titulares de contenidos</h2>
          <p>
            Publicamos una <Link href="/dmca/">política de derechos de autor</Link> y actuamos ante los avisos válidos de los titulares.
          </p>
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/pricing/" className="btn btn--primary">Ver los planes <Icon name="arrow" /></Link>
            <Link href="/faq/" className="btn btn--secondary">Leer las preguntas frecuentes</Link>
          </div>
        </div>
      </section>

      <CtaBand title="¿Quieres hablar con el equipo de IPTVPilot?" text="Escríbenos por WhatsApp antes de comprar. Muchas respuestas ya están en las [preguntas frecuentes](/faq/)." whatsappMessage={whatsappMessages.general} />
    </>
  );
}
