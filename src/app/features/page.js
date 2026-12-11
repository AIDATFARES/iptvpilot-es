import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { features } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'IPTVPilot: ventajas del IPTV en 4K con guía EPG';
const description =
  'IPTVPilot: la mejor suscripción IPTV con más de 50.000 canales, más de 200.000 películas y series VOD, 4K, guía EPG, tres accesos y soporte 24/7 por WhatsApp.';
const path = '/features/';

export const metadata = buildMetadata({ title, description, path });

const deep = [
  {
    eyebrow: 'TV en directo',
    title: 'Canales en directo ordenados como una guía de verdad',
    text: 'Los canales se ordenan por tipo y país, cada uno con su logo y el programa en emisión. Salta entre deporte, noticias y entretenimiento con el mando y fija tus favoritos arriba.',
    points: ['Más de 50.000 canales en directo', 'Ahora y a continuación en la EPG', 'Favoritos y canales recientes en la mayoría de apps'],
    image: '/images/player/ip-14.webp',
    alt: 'Reproductor de IPTVPilot con emisoras listadas por ciudad, un programa matinal en emisión y la línea de tiempo de la guía debajo',
    w: 1920,
    h: 980,
    raw: true,
  },
  {
    eyebrow: 'VOD',
    title: 'Más de 200.000 películas y series VOD para cuando lo directo puede esperar',
    text: 'Las películas y las series tienen sus propios estantes con carteles y valoraciones. Los episodios se agrupan por temporada y la mayoría de reproductores retoman en el minuto donde lo dejaste.',
    points: ['Películas y series completas', 'Carteles, valoraciones y sinopsis', 'Retomar donde lo dejaste en la mayoría de apps'],
    image: '/images/player/ip-01.webp',
    alt: 'Categoría de series 4K de IPTVPilot con filas de carteles, años y valoraciones',
    w: 1920,
    h: 952,
    raw: true,
  },
  {
    eyebrow: 'Todas las pantallas',
    title: 'Un solo acceso para tele, portátil y móvil',
    text: 'Instala el reproductor en cada dispositivo de casa. Tu plan decide cuántos reproducen a la vez, así que un partido, un drama y unos dibujos pueden verse al mismo tiempo.',
    points: ['1, 2 o 3 pantallas a la vez', 'Smart TV, sticks, MAG, móviles y ordenadores', 'Una guía de instalación para cada dispositivo'],
    image: '/images/sections/ip-device-lineup.webp',
    alt: 'Ilustración de una tele, un portátil, un móvil y un stick de streaming con IPTVPilot',
    w: 1200,
    h: 800,
  },
];

export default function FeaturesPage() {
  const crumbs = [{ name: 'Ventajas', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Ventajas"
        title="Lo que te da IPTVPilot"
        lead="IPTVPilot reúne TV en directo, una videoteca VOD, una guía de programación y tres tipos de acceso en una sola suscripción. Esta página explica qué significa cada parte en el día a día, antes de comparar los [planes](/pricing/)."
      />
      <section className="section" aria-labelledby="all-features-title">
        <div className="container">
          <SectionHead eyebrow="Resumen" title="Ocho ventajas en cada plan" id="all-features-title">
            Todas vienen con cada [plan](/pricing/), sea cual sea su duración o su número de pantallas.
          </SectionHead>
          <CardGrid items={features} cols={4} />
        </div>
      </section>

      {deep.map((d, i) => (
        <section key={d.title} className={`section${i % 2 === 0 ? ' section--alt' : ''}`} aria-labelledby={`deep-${i}`}>
          <div className={`container split${i % 2 ? ' split--reverse' : ''}`}>
            <Reveal className="split__media">
              <div className="media-frame media-frame--tilt">
                <Image src={d.image} alt={d.alt} width={d.w} height={d.h} sizes="(max-width: 900px) 100vw, 560px" unoptimized={d.raw} />
              </div>
            </Reveal>
            <Reveal>
              <span className="eyebrow">{d.eyebrow}</span>
              <h2 id={`deep-${i}`}>{d.title}</h2>
              <p className="lead">{d.text}</p>
              <ul className="check-list">
                {d.points.map((p) => <li key={p}><Icon name="check" /> <span>{p}</span></li>)}
              </ul>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="section section--alt" aria-labelledby="login-title">
        <div className="container">
          <SectionHead eyebrow="Tipos de acceso" title="Tres formas de iniciar sesión" id="login-title">
            Te enviamos el tipo de acceso que encaja con tu dispositivo. La [ayuda de primeros pasos](/support/getting-started/#login-details) explica cada uno con más detalle.
          </SectionHead>
          <div className="grid grid--3">
            <div className="card card--hover"><div className="icon-badge"><Icon name="lock" /></div><h3>Xtream Codes</h3><p>Una dirección de servidor, un usuario y una contraseña. Carga los grupos, la EPG y la videoteca VOD de una vez, por eso la mayoría de reproductores actuales lo prefieren.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="doc" /></div><h3>Enlace M3U</h3><p>Una dirección web que abre casi cualquier reproductor, incluido <Link href="/installation/windows/">VLC en un ordenador</Link>.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="box" /></div><h3>Portal MAG</h3><p>Pensado para cajas MAG y unido a la dirección MAC de la caja. La <Link href="/installation/mag/">guía MAG</Link> muestra dónde se escribe.</p></div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Comprueba cada ventaja en tu propia tele"
        text="Pide una [prueba gratuita](/free-trial/) o ve directo a los planes."
        primary={{ href: '/pricing/', label: 'Elegir un plan' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Probar gratis"
      />
    </>
  );
}
