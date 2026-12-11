import OrderForm from '@/components/OrderForm';
import { JsonLd, PageHero } from '@/components/ui';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'IPTVPilot: pide tu suscripción IPTV online';
const description =
  'IPTVPilot: pide tu plan IPTV eligiendo 3, 6 o 12 meses, de 1 a 3 pantallas y tu dispositivo, y confirma por WhatsApp. Incluye 4K, EPG y soporte 24/7.';
const path = '/order/';

export const metadata = buildMetadata({ title, description, path });

export default function OrderPage() {
  const crumbs = [
    { name: 'Precios', path: '/pricing/' },
    { name: 'Pedido', path },
  ];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Pedido"
        title="Pide IPTVPilot online"
        lead="Elige tu plan, tus pantallas y tu dispositivo y los convertimos en un mensaje de WhatsApp listo para enviar. Una persona del equipo confirma después el total, el pago y la activación en el chat. ¿Quieres comparar antes? Mira [todos los precios](/pricing/) o la [política de reembolso](/refund-policy/)."
      />
      <section className="section">
        <div className="container">
          <OrderForm />
        </div>
      </section>
    </>
  );
}
