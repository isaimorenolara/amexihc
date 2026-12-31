// Writes one HTML file per page, plus 404.html, from the server bundle.
import assert from 'node:assert/strict'
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'
import { paths, render } from '../dist-ssr/entry-server.js'

const template = await readFile('dist/index.html', 'utf8')
const escape = (text) => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')

async function page(path) {
  const { title, description, robots, url, html } = await render(path)
  let out = template
  const put = (pattern, value) => {
    assert.match(out, pattern, `index.html no contiene ${pattern}`)
    out = out.replace(pattern, (_, before, after) => before + value + after)
  }
  const meta = (key, value) => put(new RegExp(`(<meta\\s+${key}\\s+content=")[^"]*(")`), escape(value))
  put(/(<title>)[^<]*(<\/title>)/, escape(title))
  put(/(<link rel="canonical" href=")[^"]*(")/, url)
  put(/(<div id="root">)(<\/div>)/, html)
  meta('name="robots"', robots)
  meta('property="og:url"', url)
  for (const key of ['property="og:title"', 'name="twitter:title"']) meta(key, title)
  for (const key of ['name="description"', 'property="og:description"', 'name="twitter:description"']) {
    meta(key, description)
  }
  assert.match(html, /<h1/, `${path} no tiene h1`)
  return out
}

for (const path of [...paths, '/404']) {
  const file = path === '/' ? 'dist/index.html' : `dist${path}.html`
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, await page(path))
}
await rm('dist-ssr', { recursive: true })
console.log(`${paths.length + 1} páginas en dist/`)
