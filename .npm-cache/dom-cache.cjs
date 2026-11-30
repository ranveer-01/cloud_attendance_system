const path = require('node:path')
const { gunzipSync } = require('node:zlib')
const modules = process.argv[2]
const c = require(modules + '/cacache')
const semver = require(modules + '/semver')
const source = process.argv[3]
const dest = path.resolve('.npm-cache/_cacache')
const prefix = 'make-fetch-happen:request-cache:https://registry.npmjs.org/'
function manifest(buffer) {
  const tar = gunzipSync(buffer)
  for (let offset = 0; offset < tar.length - 512;) {
    const name = tar.toString('utf8', offset, offset + 100).split(String.fromCharCode(0))[0]
    const length = parseInt(tar.toString('ascii', offset + 124, offset + 136).trim(), 8) || 0
    const start = offset + 512
    if (name.endsWith('/package.json') && name.split('/').length === 2) {
      return JSON.parse(tar.toString('utf8', start, start + length))
    }
    offset = start + Math.ceil(length / 512) * 512
  }
}
async function seed() {
  const { metadata: packMeta } = await c.get(dest, prefix + 'react')
  const { metadata: tarMeta } = await c.get(dest, prefix + 'react/-/react-18.3.1.tgz')
  const entries = await c.ls(source)
  const available = new Map()
  for (const key of Object.keys(entries)) {
    if (!key.startsWith(prefix) || !key.endsWith('.tgz')) continue
    const [name, filename] = key.slice(prefix.length).split('/-/')
    if (!filename) continue
    const version = filename.slice(name.split('/').at(-1).length + 1, -4)
    if (!semver.valid(version)) continue
    if (!available.has(name)) available.set(name, {})
    available.get(name)[version] = key
  }
  const needed = new Map()
  const missing = []
  async function include(name, range) {
    const versions = available.get(name) ?? {}
    const version = semver.maxSatisfying(Object.keys(versions), range)
    if (!version) { missing.push(name + '@' + range); return }
    if (!needed.has(name)) needed.set(name, {})
    const selected = needed.get(name)
    if (version in selected) return
    selected[version] = null
    const key = versions[version]
    const url = key.slice('make-fetch-happen:request-cache:'.length)
    const { data, integrity } = await c.get(source, key)
    const pkg = manifest(data)
    selected[version] = { ...pkg, dist: { tarball: url, integrity } }
    await c.put(dest, key, data, { metadata: { ...tarMeta, url } })
    await Promise.all(Object.entries(pkg.dependencies ?? {}).map(([dependency, spec]) => include(dependency, spec)))
  }
  await include('jsdom', '16.7.0')
  await Promise.all([...needed].map(async ([name, versions]) => {
    const url = 'https://registry.npmjs.org/' + name.replace('/', '%2f')
    const latest = Object.keys(versions).sort(semver.compare).at(-1)
    await c.put(dest, 'make-fetch-happen:request-cache:' + url, JSON.stringify({ name, versions, 'dist-tags': { latest } }), {
      metadata: { ...packMeta, url },
    })
  }))
  console.log('Prepared', needed.size, 'DOM test packages; missing', [...new Set(missing)].join(', '))
}
seed().catch(error => { console.error(error); process.exitCode = 1 })
