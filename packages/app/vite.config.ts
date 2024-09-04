import react from '@vitejs/plugin-react'
import path from 'path'
import { defineConfig, RenderBuiltAssetUrl } from 'vite'

type RenderBuiltUrlBuilder = (cdnBaseUrl: string) => RenderBuiltAssetUrl

/**
 * Update assets path to upload assets to a CDN
 */
const renderBuiltUrlBuilder: RenderBuiltUrlBuilder =
  (cdnBaseUrl: string) =>
  (filename, { type, hostId }) => {
    if (type === 'public') {
      return { relative: true }
    } else if (path.extname(hostId) === '.js') {
      return { runtime: `window.__assetsPath(${JSON.stringify(filename)})` }
    } else {
      return cdnBaseUrl + filename
    }
  }

export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    include: ['design-system', 'email-renderer'],
  },
  build: {
    commonjsOptions: {
      include: [/node_modules/, /design-system/, /email-renderer/],
    },
  },
  experimental: {
    renderBuiltUrl: process.env.CDN_BASE_URL
      ? renderBuiltUrlBuilder(process.env.CDN_BASE_URL)
      : undefined,
  },
})
