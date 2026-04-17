/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: 'https://aloho.es',
  generateRobotsTxt: true,
  changefreq: 'weekly',
  priority: 0.7,
  exclude: [
    '/aviso-legal', '/politica-privacidad', '/politica-cookies', '/terminos-condiciones',
    '/cuenta/*', '/checkout', '/carrito',
    '/api/*',
  ],
  robotsTxtOptions: {
    additionalSitemaps: ['https://aloho.es/sitemap.xml'],
    policies: [
      { userAgent: '*', allow: '/' },
      { userAgent: '*', disallow: ['/api/', '/cuenta/', '/checkout', '/aviso-legal', '/politica-privacidad', '/politica-cookies', '/terminos-condiciones'] },
    ],
  },
  transform: async (config, path) => {
    if (path === '/') return { loc: path, changefreq: 'daily', priority: 1.0, lastmod: new Date().toISOString() };
    if (path.startsWith('/producto/')) return { loc: path, changefreq: 'weekly', priority: 0.8, lastmod: new Date().toISOString() };
    if (path.startsWith('/tienda')) return { loc: path, changefreq: 'daily', priority: 0.9, lastmod: new Date().toISOString() };
    if (path.startsWith('/blog/')) return { loc: path, changefreq: 'monthly', priority: 0.7, lastmod: new Date().toISOString() };
    return { loc: path, changefreq: config.changefreq, priority: config.priority, lastmod: new Date().toISOString() };
  },
};
