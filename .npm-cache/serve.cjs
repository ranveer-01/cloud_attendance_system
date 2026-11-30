const http = require('node:http')
const path = require('node:path')
const fs = require('node:fs')
const root = path.resolve(process.argv[2])
const mime = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml' }
http.createServer((req, res) => {
  const pathname = new URL(req.url, 'http://localhost').pathname
  const target = path.join(root, pathname)
  const file = fs.existsSync(target) && fs.statSync(target).isFile() ? target : pathname.includes('.') ? '' : path.join(root, 'index.html')
  if (!file || !file.startsWith(root + path.sep)) { res.writeHead(404).end(); return }
  res.writeHead(200, { 'Content-Type': mime[path.extname(file)] || 'application/octet-stream' })
  fs.createReadStream(file).pipe(res)
}).listen(5173, '127.0.0.1', () => console.log('Rollcall is listening on http://127.0.0.1:5173'))
