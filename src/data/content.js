/** Bloques de contenido de marketing. Todo lo que se afirma aquí debe ser cierto para IPTVPilot. */

export const categoryTabs = [
  { id: 'all', label: 'Todo' },
  { id: 'sport', label: 'Deportes' },
  { id: 'screen', label: 'Cine y series' },
  { id: 'live', label: 'Noticias y cadenas' },
  { id: 'family', label: 'En familia' },
  { id: 'world', label: 'TV del mundo' },
];

export const categories = [
  { id: 'soccer', tab: 'sport', icon: 'trophy', tone: 'orange', title: 'Fútbol, liga tras liga', text: 'Ligas nacionales, copas europeas y fechas de selecciones, con la hora del partido visible en la guía EPG antes de que empiece.' },
  { id: 'us-leagues', tab: 'sport', icon: 'trophy', tone: 'pink', title: 'Baloncesto, tenis y más', text: 'Cadenas deportivas y canales partido a partido, para localizar rápido un encuentro cuando hay varios a la vez.' },
  { id: 'fight-race', tab: 'sport', icon: 'bolt', tone: 'butter', title: 'Motor y combates', text: 'Fines de semana de carreras, cámaras a bordo, veladas de boxeo y MMA, cada uno en su grupo los días que se emiten.' },
  { id: 'films', tab: 'screen', icon: 'film', tone: 'orange', title: 'Una videoteca enorme', text: 'Estrenos, clásicos y estantes por género entre más de 200.000 títulos VOD, con cartel, valoración y sinopsis breve.' },
  { id: 'boxsets', tab: 'screen', icon: 'play', tone: 'pink', title: 'Series completas, temporada a temporada', text: 'Las series se dividen por temporada y episodio. Empieza por el primer capítulo o sigue donde lo dejaste anoche.' },
  { id: 'uhd', tab: 'screen', icon: 'spark', tone: 'butter', title: 'Secciones en 4K', text: 'Los canales y títulos Ultra HD van juntos, con versiones Full HD cerca para líneas más lentas y pantallas antiguas.' },
  { id: 'news', tab: 'live', icon: 'news', tone: 'orange', title: 'Noticias las 24 horas', text: 'Canales de información nacional e internacional siempre en emisión, del primer boletín a la última hora.' },
  { id: 'local', tab: 'live', icon: 'tv', tone: 'pink', title: 'Cadenas generalistas y autonómicas', text: 'Grandes cadenas y canales regionales agrupados, cada uno con lo que emiten ahora y lo que viene después.' },
  { id: 'lifestyle', tab: 'live', icon: 'music', tone: 'butter', title: 'Documentales, música y estilo de vida', text: 'Canales de documentales, viajes, cocina, reality y música para las noches sin partido.' },
  { id: 'cartoons', tab: 'family', icon: 'kids', tone: 'orange', title: 'Canales infantiles', text: 'Los dibujos y los canales para niños tienen sus propios grupos, y muchas apps permiten bloquearlos o separarlos de las secciones para adultos.' },
  { id: 'family-films', tab: 'family', icon: 'users', tone: 'pink', title: 'Cine en familia', text: 'Películas de animación y cine para todos los públicos en la videoteca VOD, ideales para la tarde del domingo en el sofá.' },
  { id: 'world', tab: 'world', icon: 'globe', tone: 'butter', title: 'La tele de casa, vivas donde vivas', text: 'Paquetes de Europa, Latinoamérica, África, Oriente Medio y Asia, útiles cuando en casa se ve la tele en dos idiomas.' },
];

export const steps = [
  { n: 1, title: 'Elige tu plan', text: 'Escoge 1, 2 o 3 pantallas y 3, 6 o 12 meses en la [página de precios](/pricing/). ¿Aún dudas? Pide primero una [prueba gratuita](/free-trial/).', href: '/pricing/', cta: 'Ver los planes' },
  { n: 2, title: 'Confirma por WhatsApp', text: 'Tu elección se abre como un mensaje ya escrito. Cuando se acuerda el pago, tus [datos de acceso](/support/getting-started/#login-details) llegan en el mismo chat.', href: '/order/', cta: 'Abrir el formulario de pedido' },
  { n: 3, title: 'Instala y a ver la tele', text: 'Sigue la [guía de tu dispositivo](/installation/), escribe el acceso y la lista de canales se carga. Si te atascas, el equipo está en línea.', href: '/installation/', cta: 'Buscar mi guía' },
];

/** Solo opiniones reales de clientes. Vacío hasta que haya reseñas auténticas y con permiso. */
export const reviews = [];

export const screenFilters = [{ id: 'all', label: 'Todo' }];

const S = (name) => `/images/player/${name}.webp`;

const SIZE = {
  'ip-01': [1920, 952], 'ip-02': [1920, 951], 'ip-03': [1920, 951], 'ip-04': [1920, 951], 'ip-05': [1920, 946],
  'ip-06': [1920, 946], 'ip-08': [1920, 950], 'ip-09': [1920, 946], 'ip-10': [1920, 946], 'ip-11': [1920, 952],
  'ip-12': [1920, 950], 'ip-13': [1920, 918], 'ip-14': [1920, 980], 'ip-16': [1920, 968], 'ip-17': [1920, 974],
};
export const screenSize = (src) => SIZE[src.split('/').pop().replace('.webp', '')] || [1920, 950];

/** Capturas reales del reproductor. Los pies de foto dicen solo lo que se ve; los canales vienen de todo el mundo. */
export const screens = [
  { id: 'nba', tag: 'Baloncesto', image: S('ip-05'), title: 'Un canal por partido de baloncesto', text: 'Canales de baloncesto con el nombre de cada encuentro y el reproductor mostrando la pantalla final.' },
  { id: 'ucl-replay', tag: 'Fútbol', image: S('ip-12'), title: 'Repeticiones de Champions League', text: 'Un canal de repeticiones de fútbol de clubes con el partido en marcha y su grupo en la lista de al lado.' },
  { id: 'series-4k', tag: 'Series 4K', image: S('ip-01'), title: 'Un estante de series en 4K', text: 'Carteles de una categoría de series Ultra HD, cada uno con año y valoración, junto a la lista de grupos.' },
  { id: 'hockey', tag: 'Hockey', image: S('ip-16'), title: 'Hockey con la guía debajo', text: 'Un partido en directo en la ventana del reproductor, un grupo deportivo a la izquierda y la guía en línea de tiempo abajo.' },
  { id: 'anime', tag: 'Anime', image: S('ip-02'), title: 'Una sección de anime', text: 'Una cuadrícula de carteles de anime que mezcla series largas y temporadas nuevas.' },
  { id: 'f1', tag: 'Motor', image: S('ip-10'), title: 'Cobertura de fin de semana de carreras', text: 'Un grupo de motor en varios idiomas, que aquí muestra una entrevista en el paddock.' },
  { id: 'disney', tag: 'Familia', image: S('ip-03'), title: 'Series familiares y de animación', text: 'Una categoría de series familiares ordenada por fecha de alta, con carteles de imagen real y de animación.' },
  { id: 'mlb', tag: 'Béisbol', image: S('ip-06'), title: 'Béisbol, partido a partido', text: 'Un paquete de béisbol donde cada partido tiene su canal, con un bateador en el plato.' },
  { id: 'vip', tag: 'TV deportiva', image: S('ip-09'), title: 'Canales deportivos numerados', text: 'Un paquete deportivo premium listado canal a canal, con un programa de estudio en emisión.' },
  { id: 'cfb', tag: 'Fútbol americano', image: S('ip-04'), title: 'Fútbol universitario en sábado', text: 'Un partido en juego en una cadena deportiva, con otros encuentros listados en el mismo grupo.' },
  { id: 'drama', tag: 'Premium', image: S('ip-13'), title: 'Canales premium de drama', text: 'Un grupo de entretenimiento premium con un drama histórico en la vista previa.' },
  { id: 'world-news', tag: 'Noticias', image: S('ip-08'), title: 'Noticias internacionales', text: 'Una categoría de canales de información 24 horas con el programa actual junto a la imagen.' },
];

/** Cifras destacadas (solo datos confirmados, ver config/site.js). */
export const highlights = [
  { icon: 'tv', value: '50.000+', label: 'canales en directo' },
  { icon: 'film', value: '200.000+', label: 'películas y series VOD' },
  { icon: 'spark', value: '4K y FHD', label: 'calidad de imagen' },
  { icon: 'shield', value: '99,9 %', label: 'disponibilidad de servidores' },
  { icon: 'epg', value: 'EPG', label: 'guía incluida' },
  { icon: 'screens', value: '1 a 3', label: 'pantallas por plan' },
  { icon: 'chat', value: '24/7', label: 'soporte por WhatsApp' },
  { icon: 'globe', value: 'España', label: 'pensado para tu casa' },
];

export const features = [
  { icon: 'spark', title: '4K nítido cuando se puede', text: 'Muchos canales y títulos se ven en 4K y el resto en Full HD. El resultado depende también de tu dispositivo y de [la velocidad de tu internet](/blog/cortes-iptv-solucion/).' },
  { icon: 'epg', title: 'Una guía de TV que funciona', text: 'La [EPG](/support/troubleshooting/#blank-guide) se carga en las apps compatibles, así que la programación de esta noche está a un desplazamiento.' },
  { icon: 'devices', title: 'No hay que comprar nada nuevo', text: 'Añade una app reproductora a un [dispositivo que ya tienes](/devices/): Fire TV, Smart TV, Apple TV, MAG, móvil, tablet u ordenador.' },
  { icon: 'doc', title: 'Tres tipos de acceso', text: 'Xtream Codes, un enlace M3U o un portal MAG. La [ayuda de primeros pasos](/support/getting-started/#login-details) te dice cuál encaja con tu app.' },
  { icon: 'grid', title: 'Grupos de canales ordenados', text: 'Deportes, noticias, cine, infantil y TV del mundo se ordenan por tipo y país, para que la [lista de canales](/channels/) sea fácil de recorrer.' },
  { icon: 'screens', title: '1, 2 o 3 pantallas', text: 'Instala la app donde quieras. Las [pantallas de tu plan](/pricing/) son las que pueden reproducir al mismo tiempo.' },
  { icon: 'chat', title: 'Personas, no bots', text: 'Escribe al [equipo de soporte](/support/) a cualquier hora y una persona revisa tu instalación.' },
  { icon: 'gift', title: 'Pruébalo antes de pagar', text: 'Pide una [prueba gratuita](/free-trial/) y valora la imagen en tu propia tele y con tu conexión.' },
];

/** Garantías breves cerca de los planes. */
export const promises = [
  { icon: 'gift', title: 'Prueba gratis primero', text: 'Mira IPTVPilot en tu pantalla con una [prueba gratuita](/free-trial/) antes de pagar nada.' },
  { icon: 'plans', title: 'Precios claros', text: '[Cada plan](/pricing/) muestra su total, duración y pantallas. Sin permanencia y sin extras ocultos.' },
  { icon: 'shield', title: 'Reembolso en 5 días', text: 'Si un fallo técnico impide ver y el soporte no logra arreglarlo, la [política de reembolso](/refund-policy/) se aplica durante 5 días.' },
  { icon: 'globe', title: 'Pensado para España', text: 'Hecho para ver la tele en España, con canales de todo el mundo y la tele de casa para quien vive aquí.' },
];
