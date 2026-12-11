import Link from 'next/link';
import { notFound } from 'next/navigation';
import Icon from '@/components/Icon';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CtaBand, JsonLd, PageHero, RichText } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { getGuide, guides } from '@/data/guides';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, howToLd, plainText, webPageLd } from '@/lib/jsonld';

/** Per-device meta descriptions (unique per guide). */
const guideMeta = {
  firestick: 'IPTVPilot en Firestick y Fire TV: descarga un reproductor de la Appstore, inicia sesión y ve más de 50.000 canales en hasta 4K. Pasos cortos y ayuda 24/7.',
  'android-tv': 'IPTVPilot en Android TV y Google TV: instala un reproductor de Google Play, inicia sesión y ve TV en directo y más de 200.000 títulos VOD en la pantalla grande.',
  'samsung-tv': 'IPTVPilot en una Smart TV Samsung sin caja extra: elige un reproductor en Samsung Apps, enlaza tu lista y ve en 4K con guía EPG.',
  'lg-tv': 'IPTVPilot en Smart TV LG: instala un reproductor webOS, conecta tu lista y ve deporte, noticias y cine en directo sin hardware extra.',
  'apple-tv': 'IPTVPilot en Apple TV: descarga un reproductor de la App Store, inicia sesión con el mando Siri Remote y disfruta de canales en directo y cine 4K en tvOS.',
  mag: 'IPTVPilot en una caja MAG: envía la dirección MAC, escribe la URL del portal, reinicia y los canales cargan con la guía EPG. Soluciones a errores y ayuda 24/7.',
  iphone: 'IPTVPilot en iPhone y iPad: instala un reproductor, inicia sesión y lleva la tele y las series a todas partes, o envíalas a la tele de casa con AirPlay.',
  android: 'IPTVPilot en móviles y tablets Android: instala un reproductor de Google Play, inicia sesión y ve la tele donde quieras, o envíala a tu tele.',
  windows: 'IPTVPilot en un PC con Windows: ve TV en directo y cine 4K con un reproductor de Microsoft Store o VLC y tu enlace M3U. Pasos y soluciones rápidas.',
  mac: 'IPTVPilot en Mac: convierte un MacBook o iMac en una tele con un reproductor nativo o VLC y más de 50.000 canales. Pasos sencillos.',
};

const guideTitle = (name) => {
  const long = `IPTVPilot: cómo instalar IPTV en ${name}`;
  return long.length <= 60 ? long : `IPTVPilot: IPTV en ${name}`;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map((g) => ({ device: g.slug }));
}

export async function generateMetadata({ params }) {
  const { device } = await params;
  const g = getGuide(device);
  if (!g) return {};
  return buildMetadata({
    title: guideTitle(g.device.seoName || g.device.name),
    description: guideMeta[g.device.slug] || `IPTVPilot: guía para instalar IPTV en ${g.device.seoName || g.device.name}, con reproductor, acceso y ayuda 24/7 por WhatsApp.`,
    path: `/installation/${g.slug}/`,
  });
}

export default async function GuidePage({ params }) {
  const { device } = await params;
  const g = getGuide(device);
  if (!g) notFound();
  const path = `/installation/${g.slug}/`;
  const crumbs = [
    { name: 'Instalación', path: '/installation/' },
    { name: g.device.name, path },
  ];
  const related = g.related.map(getGuide).filter(Boolean);

  return (
    <>
      <JsonLd
        data={graph(
          webPageLd({ path, name: g.title, description: plainText(g.intro) }),
          breadcrumbLd(crumbs),
          howToLd(g),
          faqLd(g.faq),
        )}
      />
      <PageHero breadcrumbs={crumbs} eyebrow="Guía de instalación" title={g.title} lead={g.intro}>
        <div className="btn-row">
          <a href="#steps" className="btn btn--primary">Ir a los pasos</a>
          <WhatsAppButton message={whatsappMessages.installation(g.device.name)} variant="outline">
            Guíame paso a paso
          </WhatsAppButton>
        </div>
      </PageHero>

      <section className="section">
        <div className="container guide-layout">
          <div>
            <div className="guide-section">
              <h2>Antes de empezar</h2>
              <ul className="req-list">
                {g.requirements.map((r) => (
                  <li key={r}><Icon name="check" /> {r}</li>
                ))}
              </ul>
            </div>

            <div className="guide-section" id="steps">
              <h2>IPTVPilot en {g.device.short}: los pasos</h2>
              <ol className="step-list">
                {g.steps.map((s) => (
                  <li key={s.title}>
                    <h3>{s.title}</h3>
                    <p><RichText text={s.body} /></p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="guide-section">
              <h2>Problemas y soluciones en {g.device.short}</h2>
              <div className="grid" style={{ gap: 14 }}>
                {g.troubleshooting.map((t) => (
                  <div key={t.q} className="card" style={{ padding: 22 }}>
                    <h3 style={{ fontSize: '1.02rem' }}>{t.q}</h3>
                    <p><RichText text={t.a} /></p>
                  </div>
                ))}
              </div>
            </div>

            <div className="guide-section">
              <h2>Preguntas sobre {g.device.short}</h2>
              <FaqAccordion items={g.faq} defaultOpen={-1} />
            </div>
          </div>

          <aside className="guide-aside" aria-label="Navegación de la guía">
            <div className="card">
              <p className="heading-style guide-aside__title">¿Atascado en un paso?</p>
              <p style={{ marginBottom: 16 }}>Envía el modelo de tu dispositivo y una foto de la pantalla, o busca en el <Link href="/support/">centro de ayuda</Link>.</p>
              <WhatsAppButton message={whatsappMessages.installation(g.device.name)} block size="sm">
                Escríbenos por WhatsApp
              </WhatsAppButton>
            </div>
            {related.length > 0 && (
              <div className="card">
                <p className="heading-style guide-aside__title">Dispositivos relacionados</p>
                <ul>
                  {related.map((r) => (
                    <li key={r.slug}><Link href={`/installation/${r.slug}/`}>{r.device.name}</Link></li>
                  ))}
                </ul>
              </div>
            )}
            <div className="card">
              <p className="heading-style guide-aside__title">Páginas útiles</p>
              <ul>
                <li><Link href="/devices/">Dispositivos compatibles</Link></li>
                <li><Link href="/pricing/">Precios</Link></li>
                <li><Link href="/faq/">Preguntas frecuentes</Link></li>
                <li><Link href="/support/getting-started/">Ayuda de primeros pasos</Link></li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <CtaBand
        title={`¿Listo para ver la tele en ${g.device.short}?`}
        text="Elige un [plan de IPTVPilot](/pricing/) o [pide una prueba gratuita](/free-trial/). Tu acceso llega por WhatsApp cuando tu línea esté activa."
        whatsappMessage={whatsappMessages.installation(g.device.name)}
        whatsappLabel="Escribir al equipo"
      />
    </>
  );
}
