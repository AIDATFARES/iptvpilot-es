import Link from 'next/link';
import Icon from '@/components/Icon';
import Pricing from '@/components/Pricing';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import Reveal from '@/components/Reveal';
import CategoryExplorer from '@/components/CategoryExplorer';
import ScreenGallery from '@/components/ScreenGallery';
import { DeviceGrid, PostCard, Steps } from '@/components/Sections';
import { CtaBand, JsonLd, RichText, SectionHead } from '@/components/ui';
import { facts, whatsappMessages } from '@/config/site';
import { highlights, promises } from '@/data/content';
import { homeFaq } from '@/data/faq';
import { posts } from '@/data/blog';
import { resellerConfig } from '@/config/pricing';
import { activeDurations, formatMoney, getPrice } from '@/lib/pricing';
import { buildMetadata } from '@/lib/seo';
import { faqLd, graph, serviceLd, webPageLd } from '@/lib/jsonld';

const title = 'IPTVPilot: IPTV España con 50.000 canales en 4K';
const description =
  'IPTVPilot: la mejor suscripción IPTV para España, con más de 50.000 canales y más de 200.000 películas y series VOD en 4K. Prueba gratis y soporte 24/7.';

export const metadata = buildMetadata({ title, description, path: '/' });

export default function HomePage() {
  const monthly = activeDurations()
    .map((d) => ({ d, p: getPrice(1, d.id).price }))
    .filter((x) => x.p != null)
    .map((x) => x.p / x.d.months);
  const lowestMonthly = monthly.length ? formatMoney(Math.min(...monthly)) : null;
  const packs = resellerConfig.packages;

  return (
    <>
      <JsonLd data={graph(webPageLd({ path: '/', name: title, description }), serviceLd(), faqLd(homeFaq))} />

      {/* Cabecera sin imagen: mismo fondo que el resto de la web, texto centrado */}
      <section className="ip-hero" aria-labelledby="hero-title">
        <div className="container ip-hero__inner">
          <p className="ip-hero__pill">
            <b>4K</b> {lowestMonthly ? `Desde ${lowestMonthly} al mes` : 'IPTV sin complicaciones'}
          </p>
          <h1 id="hero-title">
            <span className="ip-hero__brand">IPTVPilot</span>, el IPTV para España con la mejor lista de canales en 4K
          </h1>
          <p className="lead">
            IPTVPilot es una suscripción IPTV con <Link href="/channels/">más de 50.000 canales en directo</Link>, más de 200.000 películas y series VOD e imagen 4K cuando la emisión lo permite. Funciona en la <Link href="/devices/">Smart TV, el Firestick, el móvil o el ordenador que ya tienes</Link>, y cada dispositivo tiene su propia <Link href="/installation/">guía de instalación</Link>.
          </p>
          <div className="btn-row btn-row--center">
            <Link href="/pricing/" className="btn btn--primary btn--lg">
              Ver los planes <Icon name="arrow" />
            </Link>
            {facts.freeTrial && (
              <WhatsAppButton message={whatsappMessages.freeTrial} size="lg" variant="outline">
                Probar gratis
              </WhatsAppButton>
            )}
          </div>
          <ul className="ip-hero__points">
            <li><Icon name="spark" /> 4K y Full HD</li>
            <li><Icon name="screens" /> 1, 2 o 3 pantallas</li>
            <li><Icon name="chat" /> Soporte 24/7 por WhatsApp</li>
          </ul>
        </div>
      </section>

      {/* Franja de datos */}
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

      {/* Planes: tres tarjetas separadas */}
      <section className="section" id="plans" aria-labelledby="plans-title">
        <div className="container">
          <SectionHead eyebrow="Planes y precios" title="Planes IPTV de 3, 6 o 12 meses" id="plans-title">
            Cada plan incluye la [lista completa de canales](/channels/), la videoteca VOD, emisiones en 4K y Full HD, la guía EPG y [ayuda a cualquier hora](/support/). Cuanto más largo el plan, menos pagas al mes.
          </SectionHead>
          <Pricing />
          <div className="grid grid--4 promises">
            {promises.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.05} className="promise">
                <Icon name={p.icon} />
                <div>
                  <h3>{p.title}</h3>
                  <p><RichText text={p.text} /></p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Cómo funciona */}
      <section className="section section--alt" aria-labelledby="how-title">
        <div className="container">
          <SectionHead eyebrow="Cómo funciona" title="Del pedido al primer canal en tres pasos" id="how-title">
            Sin técnico, sin parabólica y sin caja que alquilar. Solo necesitas un [dispositivo compatible](/devices/) y una conexión de internet en casa.
          </SectionHead>
          <Steps />
        </div>
      </section>

      {/* Tira de capturas del reproductor */}
      <section className="section" aria-labelledby="gallery-title">
        <div className="container">
          <SectionHead eyebrow="Capturas reales del reproductor" title="Así se ve IPTVPilot dentro del reproductor" id="gallery-title">
            Capturas sin retocar de una app reproductora: deporte en directo con su guía, noticias, cadenas, series premium y estantes de películas en 4K. Todo va incluido en un [plan de IPTVPilot](/pricing/), y la [página de canales](/channels/) explica cómo se agrupa.
          </SectionHead>
          <ScreenGallery />
          <div className="gallery-cta">
            <div>
              <p className="gallery-cta__title">¿Quieres ver estos canales en tu propia pantalla?</p>
              <p>Compara los <Link href="/pricing/">planes</Link>, revisa tu <Link href="/devices/">dispositivo</Link> o pregunta si un canal que sigues está incluido.</p>
            </div>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary">Ver los planes <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.channels} variant="outline">Preguntar por un canal</WhatsAppButton>
            </div>
          </div>
        </div>
      </section>

      {/* Contenidos */}
      <section className="section section--alt" aria-labelledby="cats-title">
        <div className="container">
          <SectionHead eyebrow="Qué puedes ver" title="TV en directo y VOD, ordenados en secciones claras" id="cats-title">
            Deportes, cine, noticias, infantil y TV del mundo tienen cada uno su lugar, así que el partido de esta noche o el siguiente capítulo están a un par de clics.
          </SectionHead>
          <CategoryExplorer />
        </div>
      </section>

      {/* Dispositivos */}
      <section className="section" aria-labelledby="devices-title">
        <div className="container">
          <SectionHead eyebrow="Dispositivos" title="Funciona en las pantallas que ya tienes" id="devices-title">
            IPTVPilot funciona en [Fire TV Stick](/installation/firestick/), Smart TV [Samsung](/installation/samsung-tv/) y [LG](/installation/lg-tv/), [Android TV](/installation/android-tv/), Apple TV, cajas MAG, móviles, tablets y ordenadores. Cada uno tiene su guía paso a paso.
          </SectionHead>
          <DeviceGrid limit={6} />
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/devices/" className="btn btn--secondary">Todos los dispositivos <Icon name="arrow" /></Link>
            <Link href="/installation/" className="btn btn--ghost">Guías de instalación</Link>
          </div>
        </div>
      </section>

      {/* Revendedores */}
      <section className="section section--alt" aria-labelledby="resell-title">
        <div className="container">
          <div className="resell-teaser">
            <div>
              <span className="eyebrow">Para revendedores</span>
              <h2 id="resell-title">Vende IPTV con IPTVPilot detrás</h2>
              <p className="lead">
                Compra créditos al por mayor, abre líneas de cliente desde tu propio panel y pon tus precios. Un crédito cubre un mes de una conexión, y los paquetes empiezan en {packs[0].credits} créditos por {formatMoney(packs[0].price)}.
              </p>
              <div className="btn-row">
                <Link href="/reseller/" className="btn btn--primary">Programa de revendedores <Icon name="arrow" /></Link>
                <WhatsAppButton message={whatsappMessages.resellerDemo} variant="outline">Pedir una demo del panel</WhatsAppButton>
              </div>
            </div>
            <ul className="resell-teaser__list">
              <li><Icon name="panel" /> <span><strong>Tu propio panel</strong> para crear, renovar y seguir las líneas de tus clientes</span></li>
              <li><Icon name="coins" /> <span><strong>Paquetes de créditos</strong> de {packs[0].credits} a {packs[packs.length - 1].credits} créditos</span></li>
              <li><Icon name="calc" /> <span><strong>Una calculadora de beneficio</strong> en la <Link href="/reseller/">página de revendedores</Link></span></li>
              <li><Icon name="chat" /> <span><strong>Apoyo directo por WhatsApp</strong> del equipo de IPTVPilot</span></li>
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section" aria-labelledby="faq-title">
        <div className="container faq-split">
          <div className="faq-split__aside">
            <SectionHead eyebrow="Preguntas frecuentes" title="Dudas antes de suscribirte" id="faq-title">
              Respuestas cortas a lo que más se pregunta. Las [preguntas frecuentes completas](/faq/) y el [centro de ayuda](/support/) van más a fondo.
            </SectionHead>
            <div className="faq-foot">
              <p>¿Algo más que quieras saber?</p>
              <WhatsAppButton message={whatsappMessages.general} variant="outline">Escribir al equipo</WhatsAppButton>
            </div>
          </div>
          <FaqAccordion items={homeFaq} />
        </div>
      </section>

      {/* Blog */}
      <section className="section section--alt" aria-labelledby="blog-title">
        <div className="container">
          <SectionHead eyebrow="Del blog" title="Dos guías prácticas, sin jerga" id="blog-title">
            Artículos largos y claros del equipo. Encuentra todos en el [blog](/blog/).
          </SectionHead>
          <div className="post-grid post-grid--two">
            {posts.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Listo para el próximo partido"
        text="Elige un plan ya, o [pide una prueba gratuita](/free-trial/) y comprueba la imagen en tu propia tele antes."
        primary={{ href: '/pricing/', label: 'Ver los planes de IPTVPilot' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Probar gratis"
      />
    </>
  );
}
