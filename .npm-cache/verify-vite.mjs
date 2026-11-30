import { readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { build } from '../node_modules/vite/dist/node/index.js'
import appConfig from '../vite.config.js'
const source = fileURLToPath(new URL('../src/', import.meta.url)).replaceAll('\\','/')
await build({
  ...appConfig,
  configFile: false,
  resolve: { ...appConfig.resolve, preserveSymlinks: true },
  esbuild: false,
  build: { minify: false, cssMinify: false, cssTarget: false },
  plugins: [{
    name: 'verify-precompiled-jsx',
    enforce: 'pre',
    async transform(code, filename) {
      if (filename.startsWith(source) && filename.endsWith('.jsx')) {
        code = await readFile(new URL('./compiled-jsx/' + filename.slice(source.length), import.meta.url), 'utf8')
      }
      if (/\.[cm]?jsx?(\?|$)/.test(filename)) {
        return code.replaceAll('process.env.NODE_ENV', '"production"').replaceAll('import.meta.env', '({})')
      }
    },
  }],
})
