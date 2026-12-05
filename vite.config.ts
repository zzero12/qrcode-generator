import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  // Com domínio próprio o site fica na raiz. Sem domínio, o workflow define VITE_BASE=/<repo>/.
  base: process.env.VITE_BASE ?? '/',
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      // "prompt": quando sai versão nova, o usuário escolhe a hora de atualizar
      // (assim não perde o QR code que está montando).
      registerType: 'prompt',
      includeAssets: ['favicon.svg', 'favicon.ico', 'apple-touch-icon-180x180.png'],
      manifest: {
        name: 'Gerador de QR Code',
        short_name: 'QR Code',
        description: 'Gere QR codes personalizados e baixe em PNG, SVG, JPEG, WebP ou PDF, mesmo offline.',
        lang: 'pt-BR',
        start_url: '.',
        scope: '.',
        display: 'standalone',
        background_color: '#f8fafc',
        theme_color: '#4f46e5',
        categories: ['utilities', 'productivity'],
        icons: [
          { src: 'pwa-64x64.png', sizes: '64x64', type: 'image/png' },
          { src: 'pwa-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512x512.png', sizes: '512x512', type: 'image/png' },
          { src: 'maskable-icon-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        // Pré-carrega tudo, inclusive o jsPDF (carregado sob demanda), para o PDF funcionar offline.
        globPatterns: ['**/*.{js,css,html,svg,png,ico,webmanifest}'],
        navigateFallback: 'index.html',
        // Abrir /robots.txt ou /llms.txt no navegador deve mostrar o arquivo, não o app.
        navigateFallbackDenylist: [/\.txt$/],
        cleanupOutdatedCaches: true,
      },
    }),
  ],
});
