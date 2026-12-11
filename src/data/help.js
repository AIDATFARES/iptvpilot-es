/**
 * Centro de ayuda: temas y artículos cortos. Cada tema tiene su página (/support/<id>/);
 * los artículos son secciones con ancla (#<slug>). Los párrafos admiten enlaces [texto](/ruta/) y **negrita**.
 */
export const helpCategories = [
  {
    id: 'getting-started',
    icon: 'play',
    title: 'Primeros pasos',
    seoTitle: 'IPTVPilot: primeros pasos para ver IPTV en tu tele',
    metaDescription: 'IPTVPilot te explica los primeros pasos: elige plan, recibe tu acceso Xtream, M3U o MAG, instala un reproductor y ve más de 50.000 canales en 4K. Soporte 24/7.',
    intro: 'Todo para el primer día, desde elegir plan hasta reproducir el primer canal.',
    articles: [
      {
        slug: 'how-ordering-works',
        title: 'Cómo funciona el pedido',
        body: [
          'Elige pantallas y duración en la [página de precios](/pricing/) o rellena el [formulario de pedido](/order/). Los dos abren WhatsApp con tu elección ya escrita, así que solo tienes que enviarla.',
          'Una persona del equipo responde, confirma el precio y el método de pago y activa tu línea. Esta web nunca cobra.',
        ],
      },
      {
        slug: 'login-details',
        title: 'Qué acceso vas a recibir',
        body: [
          'Recibes uno de tres tipos de acceso: **Xtream Codes** (dirección del servidor, usuario y contraseña), un **enlace M3U** o la dirección de un **portal MAG** para cajas MAG.',
          'Xtream Codes encaja con la mayoría de reproductores modernos porque carga grupos, guía y videoteca VOD a la vez. Un enlace M3U se abre en casi cualquier reproductor, VLC incluido. Un portal MAG es solo para cajas MAG y va unido a la dirección MAC de la caja.',
        ],
      },
      {
        slug: 'choosing-a-player',
        title: 'Elegir una app reproductora',
        body: [
          'IPTVPilot se reproduce dentro de apps de terceros. La mejor depende de tu dispositivo, así que el equipo te sugiere un reproductor que funcione bien ahora en tu modelo.',
          'Instálalo y sigue la [guía de tu dispositivo](/installation/). Puedes instalar el reproductor en varios dispositivos; tu plan decide cuántos reproducen a la vez.',
        ],
      },
      {
        slug: 'first-sign-in',
        title: 'Tu primer inicio de sesión',
        body: [
          'Escribe los datos exactamente como te los enviamos. El acceso distingue mayúsculas y un espacio al final provoca un error. La primera sincronización descarga la lista de canales y la guía, y puede tardar uno o dos minutos.',
          'Después, marca con una estrella los canales que más ves para que salgan primero.',
        ],
      },
      {
        slug: 'free-trial-steps',
        title: 'Cómo funciona la prueba gratuita',
        body: [
          'Completa el [formulario de prueba gratuita](/free-trial/) con tu dispositivo, tu reproductor y los canales que quieres probar. Se abre WhatsApp con tus respuestas listas para enviar.',
          'El equipo te envía el acceso de prueba en el chat. No pagas nada y solo eliges un plan si te convence. La [guía para elegir plan](/blog/elegir-plan-iptv/) enumera qué conviene probar.',
        ],
      },
    ],
  },
  {
    id: 'troubleshooting',
    icon: 'wifi',
    title: 'Solución de problemas',
    seoTitle: 'IPTVPilot: soluciones a cortes, acceso y EPG',
    metaDescription: 'IPTVPilot reúne soluciones rápidas para cortes, un acceso rechazado, una guía EPG en blanco, un canal que no carga o una app que se cierra. Ayuda 24/7.',
    intro: 'Soluciones rápidas a los problemas que más vemos. Si no bastan, el equipo está en WhatsApp de día y de noche.',
    articles: [
      {
        slug: 'buffering',
        title: 'Los canales se cortan o se congelan',
        body: [
          'Reinicia el dispositivo y el router y prueba con un cable de red en lugar de wifi. Pausa las descargas, las actualizaciones de juegos y otras emisiones en casa.',
          'Comprueba que no superas las pantallas de tu plan: un móvil o una segunda tele que se quedó reproduciendo también cuenta. La [guía de cortes](/blog/cortes-iptv-solucion/) detalla cada paso.',
        ],
      },
      {
        slug: 'login-error',
        title: 'El reproductor rechaza mi acceso',
        body: [
          'Escribe los datos otra vez a mano. Fíjate en las mayúsculas, en el número 0 frente a la letra O y en que no falte «http://» ni el puerto en la dirección del servidor.',
          'Si el error continúa, envíanos una foto desde la [página de contacto](/contact/) y revisaremos tu línea y te reenviaremos los datos.',
        ],
      },
      {
        slug: 'blank-guide',
        title: 'La guía de TV (EPG) está en blanco',
        body: [
          'Los datos de la guía suelen llegar unos minutos después del primer acceso. Busca «Actualizar EPG» o «Actualizar guía» en los ajustes del reproductor y ejecútalo una vez.',
          'Algunos reproductores solo cargan la guía con un acceso Xtream Codes. Si usas un enlace M3U, pregunta si cambiar de tipo de acceso ayudaría.',
        ],
      },
      {
        slug: 'one-channel-down',
        title: 'Un canal no se reproduce',
        body: [
          'Abre dos o tres canales más. Si funcionan, solo falla ese canal: envíanos su nombre exacto y su grupo.',
          'Si no se reproduce ninguno, reinicia el reproductor y el router y sigue los [pasos contra los cortes](#buffering).',
        ],
      },
      {
        slug: 'app-crashes',
        title: 'El reproductor se cierra constantemente',
        body: [
          'Borra la caché de la app en los ajustes del dispositivo, reinicia y libera algo de almacenamiento. En un Firestick, la causa habitual es que el stick esté lleno.',
          'Si sigue fallando, reinstala el reproductor o pide al equipo otra app que encaje con tu dispositivo.',
        ],
      },
    ],
  },
  {
    id: 'billing',
    icon: 'plans',
    title: 'Pagos y cuenta',
    seoTitle: 'IPTVPilot: ayuda con pagos, renovación y reembolsos',
    metaDescription: 'IPTVPilot explica cómo funcionan las renovaciones, las pantallas extra y el reembolso en 5 días. Planes desde 22,90 €, sin renovación automática.',
    intro: 'Renovaciones, ampliaciones, reembolsos y cómo mantener tu acceso a salvo.',
    articles: [
      {
        slug: 'renewing',
        title: 'Renovar tu plan',
        body: [
          'Los planes nunca se renuevan solos porque esta web no guarda datos de tarjeta. Escribe al equipo antes de que acabe tu plan y elige la siguiente duración en el chat o en la [página de precios](/pricing/).',
        ],
      },
      {
        slug: 'upgrading-screens',
        title: 'Añadir una pantalla',
        body: [
          '¿Necesitas una pantalla más? Envía los datos de tu plan actual desde la [página de contacto](/contact/) y te explicaremos cómo añadirla a tu línea.',
        ],
      },
      {
        slug: 'refunds',
        title: 'Reembolsos',
        body: [
          'Si un fallo técnico te impide ver y el soporte no lo resuelve en los 5 días siguientes a la compra, puedes pedir el reembolso. Las condiciones están en la [política de reembolso](/refund-policy/).',
        ],
      },
      {
        slug: 'account-safety',
        title: 'Mantener tu acceso en privado',
        body: [
          'Tu acceso es para tu propio hogar. No lo publiques ni lo compartas fuera de casa: las líneas compartidas pueden suspenderse y los espectadores extra consumen tus pantallas.',
        ],
      },
    ],
  },
];

export const getHelpCategory = (id) => helpCategories.find((c) => c.id === id);

/** Índice plano para el buscador del centro de ayuda. */
export const helpIndex = helpCategories.flatMap((c) =>
  c.articles.map((a) => ({
    category: c.title,
    categoryId: c.id,
    slug: a.slug,
    title: a.title,
    text: a.body.join(' ').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, ''),
  })),
);
