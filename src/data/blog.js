import { countWords, readingMinutes } from '@/lib/article';
import stopBuffering from './posts/cortes-iptv-solucion';
import pickPlan from './posts/elegir-plan-iptv';

/**
 * Artículos del blog (exactamente dos). Cada uno vive en ./posts/<slug>.js, escrito en el
 * formato tipo Markdown que lee lib/article.js. Si cambia un slug, añade un 301 en ./blog-redirects.mjs.
 */
export const posts = [pickPlan, stopBuffering].map((p) => ({
  ...p,
  wordCount: countWords(p.body),
  readMinutes: readingMinutes(p.body),
}));

export const getPost = (slug) => posts.find((p) => p.slug === slug);
