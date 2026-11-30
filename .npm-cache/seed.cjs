const { resolve } = require('node:path')
const c = require(process.argv[2] + '/cacache')
const source = process.argv[3]
const destination = resolve('.npm-cache/_cacache')
const packages = new Set(['react','react-dom','react-router','react-router-dom','@remix-run/router','vite','esbuild','rollup','postcss','nanoid','picocolors','scheduler','loose-envify','js-tokens','source-map-js','@types/estree','fsevents'])
async function seed() {
  const entries = await c.ls(source)
  const urls = Object.keys(entries).filter(key => {
    const prefix = 'make-fetch-happen:request-cache:https://registry.npmjs.org/'
    if (!key.startsWith(prefix)) return false
    const name = decodeURIComponent(key.slice(prefix.length).split('/-/')[0])
    return packages.has(name) || name.startsWith('@esbuild/') || name.startsWith('@rollup/rollup-')
  })
  await Promise.all(urls.map(async key => {
    const { data, metadata } = await c.get(source, key)
    if (metadata?.resHeaders?.vary?.toLowerCase().includes('accept')) delete metadata.resHeaders.vary
    await c.put(destination, key, data, { metadata })
  }))
  console.log('Copied', urls.length, 'npm cache entries into the workspace')
}
seed().catch(error => { console.error(error); process.exitCode = 1 })
