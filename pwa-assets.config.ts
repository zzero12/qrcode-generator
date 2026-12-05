import { defineConfig, minimal2023Preset as preset } from '@vite-pwa/assets-generator/config';

// Gera os ícones do PWA (64, 192, 512, maskable e apple-touch) a partir do favicon.svg.
// Rode `npm run icons` sempre que trocar o favicon.
export default defineConfig({
  headLinkOptions: { preset: '2023' },
  preset: {
    ...preset,
    maskable: { ...preset.maskable, resizeOptions: { background: '#4f46e5' } },
    apple: { ...preset.apple, resizeOptions: { background: '#4f46e5' } },
  },
  images: ['public/favicon.svg'],
});
