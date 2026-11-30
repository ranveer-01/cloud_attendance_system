const path = require('node:path')
const cache = path.resolve('.npm-cache')
const npmModules = process.argv[2]
const c = require(npmModules + '/cacache')
const { gunzipSync } = require('node:zlib')
function readManifest(gzip) {
  const tar = gunzipSync(gzip)
  for (let offset = 0; offset < tar.length - 512;) {
    const name = tar.toString('utf8', offset, offset + 100).split(String.fromCharCode(0))[0]
    const length = parseInt(tar.toString('ascii', offset + 124, offset + 136).trim(), 8) || 0
    const start = offset + 512
    if (name.endsWith('/package.json') && name.split('/').length === 2) {
      return JSON.parse(tar.toString('utf8', start, start + length))
    }
    offset = start + Math.ceil(length / 512) * 512
  }
  throw new Error('Missing package manifest')
}
const prefix = 'make-fetch-happen:request-cache:'
const registry = 'https://registry.npmjs.org/'
const cachePath = path.join(cache, '_cacache')
async function seed() {
  const entries = await c.ls(cachePath)
  const { metadata: reference } = await c.get(cachePath, prefix + registry + 'react')
  const { metadata: tarReference } = await c.get(cachePath, prefix + registry + 'react/-/react-18.3.1.tgz')
  const packages = new Map()
  await Promise.all(Object.keys(entries).filter(key => key.startsWith(prefix) && key.endsWith('.tgz')).map(async key => {
    const url = key.slice(prefix.length)
    const { data } = await c.get(cachePath, key)
    const manifest = readManifest(data)
    await c.put(cachePath, key, data, { metadata: { ...tarReference, url } })
    const integrity = entries[key].integrity
    const version = { ...manifest, dist: { tarball: url, integrity } }
    if (!packages.has(manifest.name)) packages.set(manifest.name, {})
    packages.get(manifest.name)[manifest.version] = version
  }))
  await Promise.all([...packages].map(async ([name, versions]) => {
    const url = registry + name.replace('/', '%2f')
    const latest = Object.keys(versions).sort((a,b) => require(npmModules+'/semver').compare(a,b)).at(-1)
    await c.put(cachePath, prefix + url, JSON.stringify({ name, versions, 'dist-tags': { latest } }), {
      metadata: { ...reference, url },
    })
  }))
  console.log('Prepared metadata for', packages.size, 'cached packages')
}
seed().catch(error => { console.error(error); process.exitCode = 1 })
