
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),

    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'WARDROBE AI',
        short_name: 'Wardrobe AI',
        description: 'Your personal AI-powered wardrobe and styling assistant.',
        theme_color: '#E9DDF2',
        background_color: '#FAF7FC',
        display: 'standalone',
        orientation: 'portrait',
        start_url: '/',
        icons: [
  {
    src: '/wardrobe-icon-192.png',
    sizes: '192x192',
    type: 'image/png'
  },
  {
    src: '/wardrobe-icon-512.png',
    sizes: '512x512',
    type: 'image/png'
  }
],
      },
    }),
  ],
})
