import {defineConfig} from 'vite';import react from '@vitejs/plugin-react';import tw from '@tailwindcss/vite';
// Adresse publique du site, fournie par le workflow GitHub (balises de partage)
const site=(process.env.SITE_URL||'').replace(/\/?$/,'/');
const adresse={name:'adresse-site',transformIndexHtml:h=>h.replaceAll('https://VOTRE-DOMAINE/',process.env.SITE_URL?site:'./')};
export default defineConfig({base:'./',plugins:[react(),tw(),adresse],build:{assetsInlineLimit:10000000,chunkSizeWarningLimit:2000}});
