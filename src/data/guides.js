import { devices } from './devices';

/**
 * Guías de instalación, una por dispositivo compatible. Los pasos no dependen de una app concreta:
 * el equipo de IPTVPilot indica a cada cliente qué tipo de acceso le corresponde
 * (Xtream Codes, enlace M3U o portal MAG) y qué reproductor va mejor en su equipo.
 */

const loginStep = {
  title: 'Escribe tu acceso',
  body: 'Usa el [tipo de acceso](/support/getting-started/#login-details) que te enviamos: Xtream Codes (dirección del servidor, usuario y contraseña) o un enlace M3U. Escribe despacio: los accesos distinguen mayúsculas y un espacio de más tras la contraseña es la causa más común del mensaje «error de acceso».',
};

const firstLoadStep = {
  title: 'Deja que cargue y marca tus favoritos',
  body: 'El primer inicio de sesión descarga la lista de canales y la guía, y puede tardar uno o dos minutos. Abre un grupo, reproduce un canal y marca con una estrella los que ves a diario para tenerlos arriba.',
};

const sharedRequirements = [
  'Un plan de IPTVPilot activo o una prueba gratuita, con el acceso que te enviamos por WhatsApp',
  'Una conexión a internet estable (en una tele, el cable es más estable que el wifi)',
  'Un poco de espacio libre para una app reproductora',
];

const sharedFixes = [
  {
    q: 'La app dice que el acceso es incorrecto',
    a: 'Escribe los datos a mano en vez de pegarlos. Revisa las mayúsculas, el número 0 frente a la letra O y que la dirección del servidor empiece por «http://» y termine con su puerto. ¿Sigue rechazándolo? Envíanos una captura desde la [página de contacto](/contact/).',
  },
  {
    q: 'Los canales se paran o se cortan',
    a: 'Reinicia el dispositivo y el router, usa cable si puedes y pausa las descargas grandes. Comprueba también que no superas las pantallas de [tu plan](/pricing/). Nuestra [guía de cortes](/blog/cortes-iptv-solucion/) repasa cada comprobación.',
  },
  {
    q: 'La guía de TV está en blanco',
    a: 'Los datos de la guía pueden llegar unos minutos después del primer acceso. Si sigue vacía, busca «Actualizar EPG» o «Actualizar guía» en los ajustes de la app, o lee la [solución de la guía en blanco](/support/troubleshooting/#blank-guide).',
  },
];

const deviceGuides = {
  firestick: {
    intro:
      'Un Fire TV Stick deja casi cualquier televisor con HDMI listo para IPTVPilot. Descargas un reproductor de la Amazon Appstore, escribes tu [acceso](/support/getting-started/#login-details) una vez y la lista de canales te espera cada vez que enciendes la tele.',
    requirements: ['Un Fire TV Stick, Fire TV Cube o televisor Fire TV con una cuenta de Amazon iniciada'],
    steps: [
      { title: 'Abre Buscar', body: 'En la pantalla de inicio de Fire TV, selecciona Buscar. O mantén pulsado el botón del micrófono y di el nombre del reproductor que te sugirió nuestro equipo.' },
      { title: 'Descarga el reproductor', body: 'Abre la ficha de la app, pulsa Obtener o Descargar y espera a que el botón diga Abrir. ¿No sabes qué reproductor elegir? [Pregúntanos](/contact/) antes de instalar nada.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'El reproductor va lento o se cierra solo', a: 'Ve a Ajustes, Aplicaciones, Administrar aplicaciones instaladas, elige el reproductor y pulsa Borrar caché y Forzar detención. Reinicia desde Ajustes, Mi Fire TV, Reiniciar. Un stick casi lleno suele ser la causa, así que quita las apps que no uses.' },
    ],
  },
  'android-tv': {
    intro:
      'Los televisores Android TV y Google TV, además de Chromecast con Google TV y NVIDIA Shield, instalan reproductores directamente desde Google Play. Tras iniciar sesión parece una app de TV integrada, y el mismo acceso sirve en los [móviles Android](/installation/android/).',
    requirements: ['Un dispositivo Android TV o Google TV con una cuenta de Google iniciada'],
    steps: [
      { title: 'Abre Google Play', body: 'En Google TV, abre la pestaña Aplicaciones y elige Buscar aplicaciones. En modelos antiguos de Android TV, abre Play Store desde la fila de aplicaciones.' },
      { title: 'Instala el reproductor', body: 'Busca el reproductor que te recomendó el equipo (mira los [primeros pasos](/support/getting-started/)), pulsa Instalar y luego Abrir.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'La app se queda congelada en el logo', a: 'Abre Ajustes, Aplicaciones, elige el reproductor y borra su caché y su almacenamiento. Reinicia desde Ajustes, Sistema, Reiniciar y vuelve a iniciar sesión.' },
    ],
  },
  'samsung-tv': {
    intro:
      'Las Smart TV de Samsung usan Tizen y tienen una tienda con varios reproductores IPTV. Algunos aceptan tu acceso de IPTVPilot en la propia tele; otros muestran un código de dispositivo que activas en la web del reproductor. Los [propietarios de LG](/installation/lg-tv/) siguen un camino casi igual.',
    requirements: ['Una Smart TV Samsung (Tizen) conectada a internet y con una cuenta Samsung iniciada'],
    steps: [
      { title: 'Abre Apps en Smart Hub', body: 'Pulsa Inicio en el mando, entra en Apps y usa la lupa para buscar el reproductor que te indicó el equipo.' },
      { title: 'Instala y abre', body: 'Pulsa Instalar y luego Abrir. Si la app muestra un ID de dispositivo o una dirección MAC en lugar de un formulario de acceso, anótalo para el siguiente paso.' },
      { title: 'Activa la tele o inicia sesión', body: 'En las apps con código de dispositivo, entra en la web del reproductor desde tu móvil, escribe el código y añade tu lista. En las demás, escribe tu acceso directamente en la tele.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'No encuentro el reproductor en la tienda', a: 'Algunos modelos antiguos tienen menos apps. Dinos el modelo exacto por [WhatsApp](/contact/) y te proponemos una alternativa, como un Firestick conectado al HDMI.' },
    ],
  },
  'lg-tv': {
    intro:
      'Las teles LG con webOS descargan reproductores IPTV de la LG Content Store. Se instala como cualquier otra app, y tu acceso de IPTVPilot se escribe una sola vez. Si tu tele es Samsung, mira la [guía de Samsung](/installation/samsung-tv/).',
    requirements: ['Una Smart TV LG con webOS conectada a internet y con una cuenta LG iniciada'],
    steps: [
      { title: 'Abre la LG Content Store', body: 'Pulsa el botón Inicio, abre la LG Content Store y busca el reproductor que te recomendó el equipo.' },
      { title: 'Instala la app', body: 'Pulsa Instalar y luego Iniciar. Si la app enseña un código o una MAC en lugar de pedirte el acceso, anótalo.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'La imagen se corta en la tele LG', a: 'Reinicia la tele manteniendo pulsado el botón de encendido unos segundos, comprueba que el software esté al día en Ajustes y vuelve a abrir la app. Con wifi débil, prueba con cable.' },
    ],
  },
  'apple-tv': {
    intro:
      'Apple TV ejecuta reproductores IPTV desde la App Store y es una de las formas más cómodas de ver la tele en el salón. Con el mando Siri Remote, el cambio de canal es muy rápido. Muchos de esos reproductores también existen en [iPhone y iPad](/installation/iphone/).',
    requirements: ['Un Apple TV HD o 4K con una cuenta de Apple iniciada'],
    steps: [
      { title: 'Abre la App Store', body: 'En la pantalla de inicio de Apple TV, abre la App Store y busca el reproductor que te indicó el equipo.' },
      { title: 'Descarga la app', body: 'Pulsa Obtener (o el icono de la nube) y espera a que se instale. Después pulsa Abrir.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'La app se cierra al abrir un canal', a: 'Cierra la app con un doble clic en el botón de TV y deslizando hacia arriba, y reinicia el Apple TV desde Ajustes, Sistema, Reiniciar.' },
    ],
  },
  mag: {
    intro:
      'Las cajas MAG no necesitan ninguna app: funcionan con una dirección de portal. Nos envías la dirección MAC de la etiqueta de la caja, nosotros la asociamos a tu plan y tú escribes la dirección del portal en los ajustes.',
    requirements: ['Una caja MAG conectada a la tele y a internet', 'La dirección MAC de la etiqueta inferior de la caja (empieza por 00:1A:79)'],
    steps: [
      { title: 'Envíanos la MAC', body: 'Lee la dirección MAC en la etiqueta de la caja y envíala por [WhatsApp](/contact/). La asociamos a tu plan.' },
      { title: 'Abre los ajustes del portal', body: 'En el menú de la caja entra en Ajustes, Ajustes del sistema, Servidores, Portales. Escribe el nombre y la dirección del portal que te enviamos.' },
      { title: 'Guarda y reinicia', body: 'Guarda los cambios, sal y reinicia la caja. El portal se carga con tus canales y la guía.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'La caja dice «portal no disponible»', a: 'Revisa que la dirección del portal esté escrita sin errores, que la MAC enviada sea la correcta y que la caja tenga internet. Si todo coincide, escríbenos con una foto de la pantalla.' },
    ],
  },
  iphone: {
    intro:
      'En un iPhone o iPad instalas el reproductor desde la App Store y puedes ver la tele en el sofá, en el tren o de viaje. Si quieres la imagen en la tele, envíala con AirPlay o usa un [Apple TV](/installation/apple-tv/).',
    requirements: ['Un iPhone o iPad con una versión reciente de iOS o iPadOS'],
    steps: [
      { title: 'Busca el reproductor', body: 'Abre la App Store y busca el reproductor IPTV que te indicó el equipo.' },
      { title: 'Instala la app', body: 'Pulsa Obtener y confirma con Face ID, Touch ID o tu contraseña. Después pulsa Abrir.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'El vídeo se corta con datos móviles', a: 'Los datos móviles flojos son la causa más habitual. Conéctate a wifi, o baja la calidad en los ajustes del reproductor si la señal es débil.' },
    ],
  },
  android: {
    intro:
      'Los móviles y tablets Android descargan reproductores IPTV de Google Play. Son los mismos que usa [Android TV](/installation/android-tv/), así que un solo acceso sirve para el móvil y la tele.',
    requirements: ['Un móvil o tablet Android con una versión reciente del sistema'],
    steps: [
      { title: 'Abre Google Play', body: 'Busca en Google Play el reproductor que te indicó el equipo.' },
      { title: 'Instala y abre', body: 'Pulsa Instalar y después Abrir. Acepta los permisos que pida la app.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'La app se cierra sola', a: 'Ve a Ajustes, Aplicaciones, elige el reproductor y borra la caché. Desactiva el ahorro de batería para esa app, porque a veces cierra la reproducción.' },
    ],
  },
  windows: {
    intro:
      'En un PC con Windows puedes usar un reproductor de Microsoft Store o abrir tu lista M3U directamente en VLC. Es útil para ver deporte en el ordenador o para probar el servicio rápido. En Mac los pasos son casi idénticos: mira la [guía de Mac](/installation/mac/).',
    requirements: ['Un PC con Windows 10 u 11'],
    steps: [
      { title: 'Elige un reproductor', body: 'Instala desde Microsoft Store el reproductor que te recomendó el equipo, o descarga VLC desde su web oficial.' },
      { title: 'Carga la lista', body: 'En un reproductor IPTV, escribe tu acceso. En VLC, ve a Medio, Abrir ubicación de red, pega tu [enlace M3U](/support/getting-started/#login-details) y pulsa Reproducir.' },
      loginStep,
      { title: 'Recorre los canales', body: 'En VLC, abre Ver, Lista de reproducción para ver todos los canales. Los reproductores específicos añaden grupos, favoritos y guía.' },
    ],
    troubleshooting: [
      { q: 'VLC no carga la lista', a: 'Comprueba que el enlace M3U esté completo, sin espacios al final, y que tu conexión funcione. Prueba con un reproductor IPTV específico si la lista es muy grande.' },
    ],
  },
  mac: {
    intro:
      'Un Mac ejecuta reproductores IPTV nativos de la Mac App Store o abre la lista en VLC, igual que en un [PC con Windows](/installation/windows/). Sirve para ver deporte en la pantalla del portátil o conectar el Mac a una tele.',
    requirements: ['Un Mac con una versión reciente de macOS'],
    steps: [
      { title: 'Elige un reproductor', body: 'Instala desde la Mac App Store el reproductor que te recomendamos, o descarga VLC desde su web oficial.' },
      { title: 'Carga la lista', body: 'En un reproductor IPTV, escribe tu acceso. En VLC, elige Archivo, Abrir red, pega tu [enlace M3U](/support/getting-started/#login-details) y pulsa Abrir.' },
      loginStep,
      { title: 'Recorre los canales', body: 'En VLC, abre Ventana, Lista de reproducción para ver todos los canales. Los reproductores específicos añaden grupos, favoritos y guía.' },
    ],
    troubleshooting: [
      { q: 'macOS bloquea la app', a: 'Las apps de fuera de la App Store pueden necesitar aprobación en Ajustes del Sistema, Privacidad y seguridad. Descarga solo de la App Store o de la web del desarrollador, y [pregúntanos](/contact/) si tienes dudas.' },
    ],
  },
};

const relatedMap = {
  firestick: ['android-tv', 'samsung-tv', 'lg-tv'],
  'android-tv': ['firestick', 'android', 'samsung-tv'],
  'samsung-tv': ['lg-tv', 'firestick', 'android-tv'],
  'lg-tv': ['samsung-tv', 'firestick', 'android-tv'],
  'apple-tv': ['iphone', 'mac', 'firestick'],
  mag: ['android-tv', 'firestick', 'samsung-tv'],
  iphone: ['apple-tv', 'android', 'mac'],
  android: ['android-tv', 'iphone', 'windows'],
  windows: ['mac', 'android', 'firestick'],
  mac: ['windows', 'iphone', 'apple-tv'],
};

export const guides = devices
  .filter((d) => d.supported && deviceGuides[d.slug])
  .map((d) => {
    const g = deviceGuides[d.slug];
    return {
      slug: d.slug,
      device: d,
      title: `Cómo instalar IPTV en ${d.name}`,
      intro: g.intro,
      requirements: [...sharedRequirements, ...g.requirements],
      steps: g.steps,
      troubleshooting: [...g.troubleshooting, ...sharedFixes],
      faq: [
        {
          q: `¿Qué reproductor va mejor en ${d.short}?`,
          a: 'Las apps reproductoras cambian a menudo, así que el [equipo de IPTVPilot](/contact/) te indica una que funcione bien hoy en tu modelo exacto. Pregúntanos por WhatsApp cuando quieras.',
        },
        {
          q: `¿Un plan sirve para ${d.short} y mis otros dispositivos?`,
          a: 'Sí. Instala el reproductor en todos los dispositivos que tengas. Cuántos pueden reproducir a la vez depende de las [pantallas de tu plan](/pricing/).',
        },
      ],
      related: (relatedMap[d.slug] || []).filter((s) => deviceGuides[s]),
    };
  });

export const getGuide = (slug) => guides.find((g) => g.slug === slug);
