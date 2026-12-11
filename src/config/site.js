/**
 * IPTVPilot: configuración central del negocio.
 * Todo lo que afirma la web sale de este archivo (o de ./pricing.js).
 * `null` significa "sin confirmar": la interfaz lo oculta en lugar de inventarlo.
 */

export const site = {
  name: 'IPTVPilot',
  shortName: 'IPTVPilot',
  /** Otras formas en que la gente escribe la marca (datos estructurados, nombre del sitio en Google). */
  alternateNames: ['IPTV Pilot', 'IptvPilot', 'Iptv Pilot', 'IPTVPilot España', 'IPTV Pilot España', 'iptvpilot.es'],
  contentUpdated: '2026-12-11',
  verification: { google: null, bing: null, yandex: null },
  legalName: null,
  /** www es el host canónico. Nunca se mezcla con el dominio sin www. */
  url: 'https://www.iptvpilot.es',
  locale: 'es',
  ogLocale: 'es_ES',
  tagline: 'IPTV en España, sin complicaciones.',
  description:
    'IPTVPilot es una suscripción IPTV para España con más de 50.000 canales en directo, más de 200.000 películas y series VOD en 4K, guía EPG, de 1 a 3 pantallas y soporte 24/7 por WhatsApp.',
  ogImage: '/og/iptvpilot-share.png',
  themeColor: '#f8f0dd',

  contact: {
    whatsappE164: '+447882781998',
    whatsappDigits: '447882781998',
    email: null,
  },

  social: [],
};

/** Datos confirmados del negocio. `null` = sin confirmar, no se muestra. */
export const facts = {
  channelCount: 50000,
  vodCount: 200000,
  serverUptime: '99,9 %',
  maxQuality: '4K Ultra HD y Full HD',
  epgAvailable: true,
  catchUpAvailable: null,
  activationTime: null,
  supportHours: '24/7',
  paymentMethods: [],
  refundWindowDays: 5,
  freeTrial: true,
  jurisdiction: null,
  servingRegions: ['España'],
};

const B = 'IPTVPilot';

/** Mensajes de WhatsApp ya escritos, según el contexto. */
export const whatsappMessages = {
  general: `Hola ${B}, quiero información sobre vuestros planes IPTV.`,
  header: `Hola ${B}, tengo una duda antes de contratar.`,
  support: `Hola ${B}, necesito ayuda con la instalación.`,
  help: (topic) => `Hola ${B}, he leído "${topic}" en el centro de ayuda y sigo necesitando ayuda.`,
  installation: (device) => `Hola ${B}, necesito ayuda para instalar el servicio en mi ${device}.`,
  plan: (planLabel, devices) =>
    `Hola ${B}, quiero el plan de ${planLabel} con ${devices} ${devices > 1 ? 'pantallas' : 'pantalla'}. ¿Cuál es el siguiente paso?`,
  planPrice: (planLabel, devices, price) =>
    `Hola ${B}, quiero el plan de ${planLabel} con ${devices} ${devices > 1 ? 'pantallas' : 'pantalla'} por ${price}. ¿Cuál es el siguiente paso?`,
  channels: `Hola ${B}, ¿podéis comprobar que los canales que veo están en vuestra lista?`,
  category: (name) => `Hola ${B}, quiero saber más sobre la sección de ${name}.`,
  freeTrial: `Hola ${B}, quiero empezar una prueba gratuita.`,
  reseller: (credits, price) =>
    credits
      ? `Hola ${B}, me interesa el paquete de ${credits} créditos para revendedores (${price}).`
      : `Hola ${B}, quiero información para ser revendedor.`,
  resellerDemo: `Hola ${B}, ¿puedo ver el panel de revendedor antes de comprar créditos?`,
  footer: `Hola ${B}, tengo una pregunta para el equipo.`,
};
