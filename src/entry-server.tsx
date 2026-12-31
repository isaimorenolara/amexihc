import { renderToString } from 'react-dom/server'
import { Root } from './app/Root'
import { loadPage, metaFor, pages } from './app/pages'
import { siteOrigin } from './lib/url'

export const paths = pages.map((item) => item.path)

export async function render(path: string) {
  await loadPage(path)
  return {
    ...metaFor(path),
    url: `${siteOrigin}${path}`,
    html: renderToString(<Root serverPath={path} />),
  }
}
