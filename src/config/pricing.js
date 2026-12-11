/**
 * IPTVPilot: configuración de precios (todos los precios de la web salen de aquí). Moneda: euros.
 *
 * - `price: null` muestra "A consultar" y el botón abre WhatsApp para ese plan.
 * - `enabled: false` oculta una duración en toda la web.
 * - `compareAtPrice` solo se muestra si es un precio anterior real y mayor que `price`.
 * - "Ahorras X %" se CALCULA frente al plan más corto del mismo número de pantallas; nunca se escribe a mano.
 *
 * Precios de 1 pantalla fijados tras comparar vendedores IPTV españoles (3 m: 25-33 €, 6 m: 39-48 €, 12 m: 59 €).
 * 2 pantallas = 2 x el precio de 1 pantalla con un 10 % menos en los planes de 3, 6 y 12 meses.
 * 3 pantallas = 3 x el precio de 1 pantalla.
 */

export const pricingConfig = {
  currency: 'EUR',
  currencySymbol: '€',
  deviceOptions: [1, 2, 3],
  defaultDevices: 1,

  durations: [
    { id: '1-month', months: 1, label: '1 mes', enabled: false },
    { id: '3-months', months: 3, label: '3 meses', enabled: true },
    { id: '6-months', months: 6, label: '6 meses', enabled: true },
    { id: '12-months', months: 12, label: '12 meses', enabled: true },
    { id: '24-months', months: 24, label: '24 meses', enabled: false },
  ],

  /** prices[pantallas][duración] */
  prices: {
    1: {
      '1-month': { price: 9.9, compareAtPrice: null },
      '3-months': { price: 22.9, compareAtPrice: null },
      '6-months': { price: 34.9, compareAtPrice: null },
      '12-months': { price: 54.9, compareAtPrice: null },
      '24-months': { price: 94.9, compareAtPrice: null },
    },
    2: {
      '1-month': { price: 19.8, compareAtPrice: null },
      '3-months': { price: 41.22, compareAtPrice: 45.8 }, // 2 x 22,90 = 45,80, menos 10 %
      '6-months': { price: 62.82, compareAtPrice: 69.8 }, // 2 x 34,90 = 69,80, menos 10 %
      '12-months': { price: 98.82, compareAtPrice: 109.8 }, // 2 x 54,90 = 109,80, menos 10 %
      '24-months': { price: 189.8, compareAtPrice: null },
    },
    3: {
      '1-month': { price: 29.7, compareAtPrice: null },
      '3-months': { price: 68.7, compareAtPrice: null },
      '6-months': { price: 104.7, compareAtPrice: null },
      '12-months': { price: 164.7, compareAtPrice: null },
      '24-months': { price: 284.7, compareAtPrice: null },
    },
  },

  /** Destacado visual. Id de una duración o null. */
  highlightedDuration: '12-months',
  badges: {
    '12-months': 'Recomendado',
  },

  /** Lo que incluye cada plan. Los elementos con `requires` solo salen si ese dato está confirmado en site.js. */
  features: [
    { text: 'Más de 50.000 canales en directo de todo el mundo' },
    { text: 'Más de 200.000 películas y series VOD', requires: 'vodCount' },
    { text: 'Imagen 4K Ultra HD y Full HD', requires: 'maxQuality' },
    { text: 'Guía de programación EPG incluida', requires: 'epgAvailable' },
    { text: 'Acceso Xtream Codes, M3U o portal MAG' },
    { text: 'Fire TV, Smart TV, Apple TV, MAG, móvil, PC y Mac' },
    { text: 'Prueba gratuita si la pides' },
    { text: 'Reembolso en 5 días si un fallo técnico no se resuelve' },
    { text: 'Soporte humano 24/7 por WhatsApp', requires: 'supportHours' },
  ],
};

/** Paquetes de créditos para revendedores. 1 crédito = 1 mes de servicio para una conexión de cliente. */
export const resellerConfig = {
  enabled: true,
  creditMeaning: '1 crédito = 1 mes de servicio para una conexión de cliente',
  packages: [
    { credits: 120, price: 360 },
    { credits: 240, price: 720 },
    { credits: 360, price: 1080 },
    { credits: 480, price: 1440 },
    { credits: 600, price: 1800 },
  ],
};
