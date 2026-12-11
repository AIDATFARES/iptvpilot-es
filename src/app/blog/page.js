import BlogList from '@/components/BlogList';
import { CtaBand, JsonLd, PageHero } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { posts } from '@/data/blog';
import { buildMetadata, absoluteUrl } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'IPTVPilot: blog con guías para ver IPTV sin cortes';
const description =
  'IPTVPilot: dos guías largas para elegir el mejor plan IPTV según tus pantallas y tu presupuesto, y para acabar con los cortes con wifi, cable y dispositivo.';
const path = '/blog/';

export const metadata = buildMetadata({ title, description, path });

export default function BlogIndex() {
  const crumbs = [{ name: 'Blog', path }];
  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));
  const slim = sorted.map(({ slug, title: t, description: d, category, date, readMinutes, image }) => ({ slug, title: t, description: d, category, date, readMinutes, image }));
  return (
    <>
      <JsonLd
        data={graph(
          { ...webPageLd({ path, name: title, description, type: 'CollectionPage' }), hasPart: sorted.map((p) => ({ '@id': `${absoluteUrl(`/blog/${p.slug}/`)}#article` })) },
          breadcrumbLd(crumbs),
        )}
      />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Blog"
        title="Blog de IPTVPilot: dos guías prácticas"
        lead="Artículos largos y prácticos del equipo de IPTVPilot: cómo elegir el plan adecuado y cómo acabar con los cortes. Las respuestas rápidas están en el [centro de ayuda](/support/)."
      />
      <section className="section">
        <div className="container">
          <BlogList posts={slim} />
        </div>
      </section>
      <CtaBand title="¿Quieres que tratemos un tema?" text="Envía tu idea al equipo desde la [página de contacto](/contact/)." whatsappMessage={whatsappMessages.general} />
    </>
  );
}
