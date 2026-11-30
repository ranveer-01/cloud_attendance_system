import { defineConfig } from 'vite'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'

const require = createRequire(import.meta.url)
const browserModules = {
  'rollcall-icons': ['lucide-react', 'icons.jsx'],
  'rollcall-chart': ['recharts', 'AttendanceChart.jsx'],
  'rollcall-qr': ['qrcode.react', 'QrImage.jsx'],
  'rollcall-decoder': ['qr-scanner', 'decoder.js'],
}

function resolveBrowserModule([dependency, file]) {
  try {
    require.resolve(dependency)
    return fileURLToPath(new URL(`./src/browser/${file}`, import.meta.url))
  } catch (error) {
    if (error.code !== 'MODULE_NOT_FOUND') throw error
    return fileURLToPath(new URL(`./src/browser/offline/${file}`, import.meta.url))
  }
}

export default defineConfig({
  esbuild: { jsx: 'automatic' },
  resolve: {
    alias: Object.fromEntries(Object.entries(browserModules).map(([name, files]) => [
      name, resolveBrowserModule(files),
    ])),
  },
})
