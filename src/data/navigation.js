/**
 * Navegación del sitio. Un elemento con `children` es un desplegable en escritorio
 * (y una lista simple de enlaces en el menú móvil).
 */
export const mainNav = [
  { href: '/', label: 'Inicio' },
  { href: '/pricing/', label: 'Precios' },
  { href: '/features/', label: 'Ventajas' },
  { href: '/channels/', label: 'Canales' },
  { href: '/installation/', label: 'Instalación' },
  { href: '/reseller/', label: 'Revendedores' },
  {
    label: 'Ayuda',
    href: '/support/',
    children: [
      { href: '/support/', label: 'Centro de ayuda', text: 'Soluciones de acceso, reproducción e instalación' },
      { href: '/faq/', label: 'Preguntas frecuentes', text: 'Respuestas cortas antes de pedir' },
      { href: '/devices/', label: 'Dispositivos', text: 'Pantallas y cajas compatibles' },
      { href: '/blog/', label: 'Blog', text: 'Dos guías largas paso a paso' },
      { href: '/contact/', label: 'Contacto', text: 'Habla con el equipo a cualquier hora' },
    ],
  },
];

/** Enlaces extra solo en el menú móvil. */
export const mobileExtraNav = [
  { href: '/free-trial/', label: 'Prueba gratis' },
  { href: '/about-us/', label: 'Sobre nosotros' },
];

export const footerNav = [
  {
    title: 'Servicio',
    links: [
      { href: '/pricing/', label: 'Planes y precios' },
      { href: '/free-trial/', label: 'Prueba gratis' },
      { href: '/features/', label: 'Ventajas' },
      { href: '/channels/', label: 'Canales' },
      { href: '/devices/', label: 'Dispositivos' },
      { href: '/order/', label: 'Formulario de pedido' },
    ],
  },
  {
    title: 'Instalar',
    links: [
      { href: '/installation/firestick/', label: 'Firestick' },
      { href: '/installation/samsung-tv/', label: 'Samsung TV' },
      { href: '/installation/lg-tv/', label: 'LG TV' },
      { href: '/installation/apple-tv/', label: 'Apple TV' },
      { href: '/installation/mag/', label: 'Caja MAG' },
      { href: '/installation/', label: 'Todas las guías' },
    ],
  },
  {
    title: 'Ayuda',
    links: [
      { href: '/support/', label: 'Centro de ayuda' },
      { href: '/faq/', label: 'Preguntas frecuentes' },
      { href: '/blog/', label: 'Blog' },
      { href: '/contact/', label: 'Contacto' },
      { href: '/reseller/', label: 'Revendedores' },
      { href: '/about-us/', label: 'Sobre IPTVPilot' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { href: '/terms-of-service/', label: 'Términos del servicio' },
      { href: '/privacy-policy/', label: 'Política de privacidad' },
      { href: '/refund-policy/', label: 'Política de reembolso' },
      { href: '/dmca/', label: 'Derechos de autor' },
    ],
  },
];
