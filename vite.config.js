import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['pwa-192.png', 'pwa-512.png', 'apple-touch-icon.png'],
      manifest: {
        name: 'ប្រព័ន្ធគ្រប់គ្រងទិន្ន័យបុគ្គលិក',
        short_name: 'គ្រប់គ្រងបុគ្គលិក',
        description: 'ប្រព័ន្ធគ្រប់គ្រងទិន្ន័យបុគ្គលិកដែលដំណើរការក្នុងម៉ាស៊ីនមូលដ្ឋាន គ្មាន Internet',
        theme_color: '#0f3d3e',
        background_color: '#f3f6f3',
        display: 'standalone',
        start_url: '/',
        icons: [
          { src: 'pwa-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'pwa-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,woff,woff2,png,svg,ico}'],
        maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
      },
    }),
  ],
})
