import { facts } from '@/config/site';

const plus = (n) => `${n.toLocaleString('es-ES')}+`;

/** Headline service stats — only confirmed facts from config/site.js; a stat is hidden while its value is null. */
export function serviceStats() {
  return [
    facts.maxQuality && { value: '4K & FHD', label: 'Emisiones en alta definición' },
    facts.channelCount && { value: plus(facts.channelCount), label: 'Canales de TV en directo' },
    facts.vodCount && { value: plus(facts.vodCount), label: 'Películas y series VOD' },
    facts.serverUptime && { value: facts.serverUptime, label: 'Disponibilidad de los servidores' },
  ].filter(Boolean);
}
