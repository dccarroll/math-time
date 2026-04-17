import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

const isCapacitorBuild = !!process.env.CAPACITOR_BUILD

export default defineConfig({
  base: isCapacitorBuild ? '/' : '/math-time/',
  plugins: [
    react(),
    ...isCapacitorBuild ? [] : [VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'Math Time - Save the Rainbows!',
        short_name: 'Math Time',
        description: 'A fun multiplication practice game for kids. Answer math problems to save the rainbows!',
        theme_color: '#8b5cf6',
        background_color: '#fef9f0',
        display: 'standalone',
        icons: [
          {
            src: 'icon-192.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: 'icon-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable',
          },
        ],
      },
    })],
  ],
})
