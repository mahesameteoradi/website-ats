export const SITE_CONFIG = {
  site: 'https://mahesameteoradi.github.io',
  base: '/website-ats',
};

/**
 * Menggabungkan path relatif dengan base path dari SITE_CONFIG.
 * Tautan eksternal, anchor (#), mailto, dan tel dikembalikan apa adanya.
 * @param {string} path
 * @returns {string}
 */
export function withBase(path = '/') {
  if (!path) return normalizeBase(SITE_CONFIG.base);
  if (
    path.startsWith('http://') ||
    path.startsWith('https://') ||
    path.startsWith('mailto:') ||
    path.startsWith('tel:') ||
    path.startsWith('#')
  ) {
    return path;
  }

  const base = SITE_CONFIG.base === '/' ? '' : SITE_CONFIG.base.replace(/\/+$/, '');
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${base}${cleanPath}` || '/';
}

function normalizeBase(base) {
  if (!base || base === '/') return '/';
  return base.endsWith('/') ? base : `${base}/`;
}
