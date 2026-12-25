import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

import { ADS_CONFIG } from './src/config/site.ts'

const publisher = ADS_CONFIG.adSensePublisherId

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'adsense',
      apply: (_, env) => env.command === 'build' && env.mode === 'production' && ADS_CONFIG.enabled,
      buildStart() {
        if (!/^ca-pub-\d{16}$/.test(publisher)) this.error('Invalid AdSense publisher ID')
        this.emitFile({
          type: 'asset',
          fileName: 'ads.txt',
          source: `google.com, ${publisher.slice(3)}, DIRECT, f08c47fec0942fa0\n`,
        })
      },
      transformIndexHtml() {
        return [{
          tag: 'script',
          attrs: {
            async: true,
            crossorigin: 'anonymous',
            src: `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${publisher}`,
          },
          injectTo: 'head',
        }]
      },
    },
  ],
  server: {
    host: '0.0.0.0',
    port: 3000,
    allowedHosts: true,
  },
  build: {
    outDir: 'dist',
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/react-dom') || id.includes('node_modules/react') || id.includes('node_modules/react-router')) {
            return 'vendor';
          }
        },
      },
    },
  },
})
