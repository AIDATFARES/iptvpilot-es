import { site, facts } from '@/config/site';

/**
 * Páginas legales: borradores que describen cómo funciona de verdad esta web (sin cuentas,
 * sin cookies de seguimiento, sin pagos en la web; los formularios solo preparan un mensaje de WhatsApp).
 * Los textos entre corchetes marcan datos que el titular aún debe aportar.
 */
export const legalReviewed = false;
export const legalUpdated = '2026-12-11';

const domain = site.url.replace('https://', '');
const operator = site.legalName ? `${site.legalName} («IPTVPilot», «nosotros»)` : 'IPTVPilot («nosotros»)';
const emailLine = site.contact.email ? ` o por correo en ${site.contact.email}` : '';
const placeholder = (what) => `[${what}, que aportará el titular]`;

export const legalPages = {
  terms: {
    path: '/terms-of-service/',
    title: 'Términos del servicio',
    seoTitle: 'IPTVPilot: términos del servicio y condiciones de uso',
    metaDescription: 'IPTVPilot: términos del servicio con pedidos y activación, límite de pantallas, uso en el hogar, reembolsos y soporte, en lenguaje claro antes de suscribirte.',
    description: 'Las reglas que se aplican cuando usas esta web o contratas un plan de IPTVPilot.',
    sections: [
      { h: '1. A quién se aplican estos términos', p: [`Estos términos se aplican a todas las personas que visitan ${domain} y a cada suscripción prestada por ${operator}. Hacer un pedido supone aceptarlos.`, `Titular: ${site.legalName || placeholder('Nombre comercial registrado y dirección')}.`] },
      { h: '2. El servicio', p: ['IPTVPilot da acceso a un servicio de televisión por internet. Cuando se confirma tu pedido te enviamos un acceso que introduces en una app reproductora compatible creada por un tercero. Nosotros no creamos, vendemos ni controlamos esas apps.', 'Los canales y los títulos VOD cambian con el tiempo. Si un canal te importa, pregunta al [equipo](/contact/) antes de pagar o pide una [prueba gratuita](/free-trial/).'] },
      { h: '3. Pedidos y pago', p: ['Pides escribiéndonos por WhatsApp, directamente o desde la [página de precios](/pricing/) y el [formulario de pedido](/order/), que solo preparan ese mensaje. Esta web no cobra pagos.', facts.paymentMethods.length ? `Aceptamos: ${facts.paymentMethods.join(', ')}.` : 'El equipo te explica en el chat los métodos de pago disponibles cuando haces el pedido.'] },
      { h: '4. Pantallas y uso en el hogar', p: ['Cada plan permite un número fijo de pantallas reproduciendo a la vez. Puedes instalar el reproductor en más dispositivos, pero solo ese número puede emitir al mismo tiempo.', 'Tu acceso es para tu hogar. No se permite compartirlo fuera de casa, revenderlo ni publicarlo en internet, y esas líneas pueden suspenderse. La reventa solo es posible a través del [programa oficial de revendedores](/reseller/).'] },
      { h: '5. Uso lícito', p: ['Te comprometes a no usar el servicio para nada ilegal, a no interrumpirlo, a no grabar ni redistribuir emisiones y a no saltarte los límites técnicos.'] },
      { h: '6. Reembolsos', p: ['Las solicitudes de reembolso siguen nuestra [política de reembolso](/refund-policy/).'] },
      { h: '7. Disponibilidad', p: ['Trabajamos para mantener el servicio estable, pero tu experiencia depende también de tu línea de internet, tu dispositivo y las apps de terceros, que no controlamos. No podemos prometer un acceso sin interrupciones.'] },
      { h: '8. Derechos de autor', p: ['Respetamos a los titulares de contenidos. Nuestra [política de derechos de autor](/dmca/) explica cómo plantear una reclamación.'] },
      { h: '9. Responsabilidad', p: ['En la medida en que la ley lo permita, IPTVPilot no responde de pérdidas indirectas o consecuentes derivadas del uso del servicio. Esto no limita los derechos que te reconoce la normativa de consumidores y usuarios.'] },
      { h: '10. Cambios y contacto', p: ['Podemos actualizar estos términos; la fecha de «última actualización» indica la versión vigente. Para cualquier duda, [escribe al equipo](/contact/).'] },
    ],
  },

  privacy: {
    path: '/privacy-policy/',
    title: 'Política de privacidad',
    seoTitle: 'IPTVPilot: política de privacidad y protección de datos',
    metaDescription: 'IPTVPilot: política de privacidad sin cuentas ni cookies de seguimiento, formularios que solo abren WhatsApp, datos que guardamos y tus derechos.',
    description: 'Qué datos recogen esta web y el equipo de IPTVPilot, para qué y qué opciones tienes.',
    sections: [
      { h: '1. Quién es el responsable de tus datos', p: [`Esta política explica cómo ${operator} trata los datos personales cuando visitas ${domain} o nos contactas. Titular: ${site.legalName || placeholder('Nombre comercial registrado y dirección')}.`] },
      { h: '2. Qué recoge la web', p: ['No hay cuentas de cliente y la web no guarda lo que escribes en los formularios. Los formularios de [prueba gratuita](/free-trial/), [contacto](/contact/) y [pedido](/order/) funcionan en tu navegador y abren WhatsApp con un mensaje preparado. Nada sale de tu dispositivo hasta que pulsas enviar en WhatsApp.', 'Nuestro proveedor de alojamiento puede tratar datos técnicos habituales, como la dirección IP, el tipo de navegador y las páginas solicitadas, para servir la web con seguridad.'] },
      { h: '3. Cookies y almacenamiento', p: ['No usamos cookies de publicidad ni de analítica. La web guarda una marca de sesión en tu navegador para que el aviso de WhatsApp siga cerrado después de descartarlo. Si esto cambia, actualizaremos esta política y pediremos consentimiento cuando haga falta.'] },
      { h: '4. Chats de WhatsApp', p: ['Cuando nos escribes por WhatsApp vemos tu número, el nombre de tu perfil y tus mensajes, y los usamos para responderte, tramitar tu pedido y darte soporte. WhatsApp pertenece a WhatsApp LLC / Meta, cuya política de privacidad regula el tratamiento de los mensajes.'] },
      { h: '5. Datos de la suscripción', p: ['Para gestionar tu suscripción guardamos solo lo necesario: tu número de contacto, tu plan con sus fechas de inicio y fin y, en las cajas MAG, la dirección MAC del dispositivo.'] },
      { h: '6. Cuánto tiempo los conservamos', p: ['Los registros de suscripción y soporte se conservan mientras hacen falta para prestar el servicio y cumplir obligaciones legales, y después se eliminan.'] },
      { h: '7. A quién se los comunicamos', p: ['No vendemos datos personales. Solo los compartimos con proveedores necesarios para prestar el servicio o cuando la ley lo exige.'] },
      { h: '8. Tus derechos', p: [`Para acceder a tus datos, rectificarlos o suprimirlos, contáctanos por [WhatsApp](/contact/)${emailLine}. Según el Reglamento General de Protección de Datos tienes además derecho de oposición, limitación y portabilidad, y puedes reclamar ante la Agencia Española de Protección de Datos.`] },
      { h: '9. Actualizaciones', p: ['Podemos cambiar esta política. La fecha de «última actualización» indica la versión vigente.'] },
    ],
  },

  refund: {
    path: '/refund-policy/',
    title: 'Política de reembolso',
    seoTitle: 'IPTVPilot: política de reembolso en 5 días',
    metaDescription: 'IPTVPilot: política de reembolso de 5 días. Avisa de un fallo técnico tras la compra y, si el soporte no lo arregla, pide el reembolso.',
    description: 'Cuándo un plan de IPTVPilot da derecho a reembolso y cómo pedirlo.',
    sections: [
      { h: '1. Antes de comprar', p: ['Lee la [guía de instalación](/installation/) de tu dispositivo y pregunta antes al equipo por la compatibilidad o por canales concretos. Hay una [prueba gratuita](/free-trial/) disponible si la pides, y evita la mayoría de sorpresas.'] },
      { h: `2. ${facts.refundWindowDays ? `El plazo de ${facts.refundWindowDays} días` : 'Plazo de resolución'}`, p: [facts.refundWindowDays ? `Si un fallo técnico te impide usar el servicio tras la activación, avisa al equipo en los ${facts.refundWindowDays} días siguientes a la compra. Si no se puede arreglar en ese tiempo, puedes pedir el reembolso.` : 'El equipo te confirma por escrito el plazo de reembolso cuando haces el pedido.', 'Para pedirlo, escríbenos por [WhatsApp](/contact/) con los datos de tu pedido y una breve descripción del fallo.'] },
      { h: '3. Cuándo no corresponde reembolso', p: ['Los reembolsos cubren fallos de nuestra parte que el soporte no puede resolver. Normalmente no se aplican cuando la causa es una conexión por debajo de la velocidad recomendada, un dispositivo que no puede ejecutar un reproductor adecuado o un cambio de opinión después de que el servicio funcionara como se describe.'] },
      { h: '4. Déjanos intentarlo primero', p: ['La mayoría de problemas, como un [error de acceso](/support/troubleshooting/#login-error), elegir reproductor o los [cortes](/blog/cortes-iptv-solucion/), se resuelven rápido. Por favor, deja que el equipo te ayude antes de tramitar un reembolso.'] },
      { h: '5. Cómo se devuelve el dinero', p: ['Los reembolsos aprobados se devuelven por el mismo método de pago cuando es posible. El plazo depende de ese método.'] },
      { h: '6. Tus derechos legales', p: ['Esta política no modifica los derechos que te reconoce la normativa de protección de consumidores y usuarios.'] },
    ],
  },

  dmca: {
    path: '/dmca/',
    title: 'Derechos de autor (DMCA)',
    seoTitle: 'IPTVPilot: política de derechos de autor y DMCA',
    metaDescription: 'IPTVPilot: derechos de autor y DMCA. Cómo enviar un aviso, qué debe incluir, cómo funcionan las contranotificaciones y los reincidentes.',
    description: 'Cómo pueden los titulares de derechos plantear una reclamación a IPTVPilot y cómo se tramitan las contranotificaciones.',
    sections: [
      { h: '1. Nuestra postura', p: ['IPTVPilot respeta a los titulares de contenidos y espera lo mismo de sus clientes. Revisamos cada aviso de derechos de autor y actuamos ante los válidos, lo que puede suponer retirar o desactivar el acceso al material.'] },
      { h: '2. Enviar un aviso', p: [`Envía los avisos por [WhatsApp](/contact/)${emailLine}. Agente designado y dirección postal: ${placeholder('Nombre y dirección del agente de derechos de autor')}. Incluye por favor:`], list: ['La firma física o electrónica del titular de los derechos o de un representante autorizado', 'La obra protegida que consideras infringida', 'El material o canal afectado, descrito con claridad suficiente para localizarlo', 'Tu nombre completo, dirección postal, teléfono y correo electrónico', 'Una declaración de buena fe de que el uso no está autorizado por el titular, su agente ni la ley', 'Una declaración, bajo pena de perjurio, de que el aviso es exacto y de que puedes actuar en nombre del titular'] },
      { h: '3. Contranotificaciones', p: ['Si crees que un material se retiró por error, envía una contranotificación con tus datos de contacto, la descripción del material, una declaración bajo pena de perjurio de que se retiró por error y tu aceptación de la jurisdicción del tribunal competente.'] },
      { h: '4. Infractores reincidentes', p: ['Podemos suspender o dar de baja las suscripciones de quienes infrinjan derechos de autor más de una vez.'] },
      { h: '5. Marcas', p: ['Los nombres de dispositivos, apps y canales de esta web pertenecen a sus titulares y solo se citan para describir la [compatibilidad](/devices/). Mencionarlos no implica respaldo.'] },
    ],
  },
};
