import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { HERO_SIZES, images } from './src/data/images.ts';

/**
 * The hero photo is the home page's LCP element, but as a client-rendered <img> the
 * browser would only discover it after the JS bundle has downloaded and run. This
 * inline script (right after <meta charset>, ahead of the stylesheet, so it does not
 * wait for CSS) starts the download immediately, on the home route only. It uses the
 * exact srcset/sizes of the hero's AVIF <source>, so the request is reused rather than
 * duplicated; browsers without AVIF skip it because of the `type`.
 */
function preloadHeroImage(): Plugin {
  const attrs = {
    rel: 'preload',
    as: 'image',
    type: 'image/avif',
    imagesrcset: images.hero.avifSrcSet,
    imagesizes: HERO_SIZES,
    fetchpriority: 'high',
  };
  const script =
    `if(location.pathname==='/'){var l=document.createElement('link');` +
    Object.entries(attrs)
      .map(([k, v]) => `l.setAttribute(${JSON.stringify(k)},${JSON.stringify(v)});`)
      .join('') +
    `document.head.appendChild(l)}`;

  return {
    name: 'greennest:preload-hero-image',
    transformIndexHtml(html) {
      const anchor = '<meta charset="UTF-8" />';
      if (!html.includes(anchor)) throw new Error(`preload-hero-image: ${anchor} not found in index.html`);
      return html.replace(anchor, `${anchor}\n    <script>${script}</script>`);
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), preloadHeroImage()],
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            // Framework code changes far less often than app code: a separate chunk stays
            // cached in returning visitors' browsers across deploys.
            { name: 'vendor', test: /[\\/]node_modules[\\/](react|react-dom|react-router|react-router-dom|scheduler)[\\/]/ },
          ],
        },
      },
    },
  },
});
