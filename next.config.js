// PWA com next-pwa 5.6: gera public/sw.js (e os workbox-*.js) no `npm run build`.
const withPWA = require("next-pwa")({
  dest: "public",
  // No App Router o next-pwa não registra o worker sozinho: quem registra é components/registrar-sw.tsx
  register: false,
  // O app-build-manifest.json responde 404 e, se entrar no precache, o worker não instala
  buildExcludes: [/app-build-manifest\.json$/],
  // No `npm run dev` não há worker: o cache atrapalharia ver as mudanças
  disable: process.env.NODE_ENV === "development",
  runtimeCaching: [
    {
      // Números do painel: sempre da rede, nunca do cache. Sem internet, o bloco fica vazio
      // em vez de mostrar números velhos como se fossem atuais.
      urlPattern: ({ url }) => url.pathname.startsWith("/api/"),
      handler: "NetworkOnly",
    },
    {
      // Páginas: tenta a rede e, sem internet, abre a última cópia do cache "paginas"
      // (o mesmo que o registrar-sw.tsx preenche com a página aberta na primeira visita).
      urlPattern: ({ request }) => request.mode === "navigate",
      handler: "NetworkFirst",
      options: {
        cacheName: "paginas",
        networkTimeoutSeconds: 3,
        expiration: { maxEntries: 32 },
        plugins: [
          {
            // Não guarda erro nem redirecionamento (ex.: /dashboard sem sessão vira /login)
            cacheWillUpdate: async ({ response }) =>
              response && response.ok && !response.redirected ? response : null,
          },
        ],
      },
    },
  ],
});

/** @type {import('next').NextConfig} */
const nextConfig = {};

module.exports = withPWA(nextConfig);
