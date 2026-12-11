import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import ScreenGallery from '@/components/ScreenGallery';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { categories, categoryTabs } from '@/data/content';
import { serviceStats } from '@/lib/stats';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'IPTVPilot: lista IPTV con más de 50.000 canales';
const description =
  'IPTVPilot: la mejor lista IPTV para España, con más de 50.000 canales y más de 200.000 películas y series VOD en 4K: deporte, noticias, infantil y mundo.';
const path = '/channels/';

export const metadata = buildMetadata({ title, description, path });

export default function ChannelsPage() {
  const crumbs = [{ name: 'Canales', path }];
  const groups = categoryTabs.filter((t) => t.id !== 'all').map((t) => ({ ...t, items: categories.filter((c) => c.tab === t.id) }));
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'CollectionPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Canales y VOD"
        title="Más de 50.000 canales en directo y 200.000 títulos VOD"
        lead="IPTVPilot ordena su lista por tipo y país, para que el deporte en directo, las noticias, la tele infantil y los paquetes del mundo sean fáciles de encontrar. Todo viene con cada [plan](/pricing/), en 4K o Full HD y con la guía de programación incluida."
      />

      <section className="section section--tight" aria-labelledby="gallery-title">
        <div className="container">
          <SectionHead eyebrow="Capturas reales del reproductor" title="La lista de canales, tal como la muestra el reproductor" id="gallery-title">
            Cada captura sale de una app reproductora con el servicio iniciado: partidos en directo junto a la guía, cadenas y emisoras, drama premium y los estantes VOD. Desplaza la tira y abre cualquier imagen a tamaño completo.
          </SectionHead>
          <ul className="stat-tiles">
            {serviceStats().map((s) => (
              <li key={s.label}><strong>{s.value}</strong> <span>{s.label}</span></li>
            ))}
          </ul>
          <ScreenGallery />
          <div className="gallery-cta">
            <div>
              <p className="gallery-cta__title">¿Quieres estos canales en tu propia pantalla?</p>
              <p>Elige un <Link href="/pricing/">plan</Link> o revisa antes tu <Link href="/devices/">dispositivo</Link>.</p>
            </div>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary">Ver los planes <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.channels} variant="outline">Preguntar por un canal</WhatsAppButton>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="groups-title">
        <div className="container">
          <SectionHead eyebrow="Cómo está organizada" title="Cinco áreas, un solo acceso" id="groups-title">
            Los nombres de canales y los paquetes cambian con el tiempo, así que en lugar de una lista que caduca, aquí tienes cómo se organiza la oferta. ¿Buscas un canal concreto? [Pregúntanos](/contact/) o compruébalo en una [prueba gratuita](/free-trial/).
          </SectionHead>
          <div className="channel-groups">
            {groups.map((g) => (
              <Reveal key={g.id} className="channel-group">
                <h3 className="channel-group__title">{g.label}</h3>
                <ul>
                  {g.items.map((c) => (
                    <li key={c.id} className={`bento__card bento__card--${c.tone} bento__card--static`}>
                      <div className="bento__head">
                        <span className="bento__icon"><Icon name={c.icon} /></span>
                        <h4 className="bento__title">{c.title}</h4>
                      </div>
                      <p>{c.text}</p>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="quality-title">
        <div className="container split">
          <Reveal className="split__media">
            <div className="media-frame media-frame--tilt">
              <Image src="/images/sections/ip-world-reel.webp" alt="Ilustración de un globo con canales de todo el mundo para ver la tele en España con IPTVPilot" width={1200} height={800} sizes="(max-width: 900px) 100vw, 560px" />
            </div>
          </Reveal>
          <div>
            <SectionHead eyebrow="Imagen y guía" title="Qué esperar en pantalla" id="quality-title" />
            <ul className="check-list check-list--big">
              <li><Icon name="check" /> <span><strong>4K y Full HD.</strong> Muchos canales y títulos se emiten en 4K y el resto en Full HD. Tu línea y tu dispositivo marcan el límite, como explica la <Link href="/blog/cortes-iptv-solucion/">guía de cortes</Link>.</span></li>
              <li><Icon name="check" /> <span><strong>Una guía de TV que funciona.</strong> Ahora y a continuación de cada canal en las apps con EPG. ¿Guía en blanco? Prueba esta <Link href="/support/troubleshooting/#blank-guide">solución rápida</Link>.</span></li>
              <li><Icon name="check" /> <span><strong>Servidores disponibles el 99,9 % del tiempo.</strong> Están dimensionados para las noches de más audiencia y los grandes eventos. Si un canal falla, la <Link href="/support/troubleshooting/">página de problemas</Link> enumera qué probar.</span></li>
            </ul>
          </div>
        </div>
      </section>

      <CtaBand
        title="Comprueba que tu canal favorito está"
        text="Pregunta antes de comprar o compruébalo tú mismo en una [prueba gratuita](/free-trial/)."
        primary={{ href: '/pricing/', label: 'Ver los planes de IPTVPilot' }}
        whatsappMessage={whatsappMessages.channels}
        whatsappLabel="Preguntar por un canal"
      />
    </>
  );
}
