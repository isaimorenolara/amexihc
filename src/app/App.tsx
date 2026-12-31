import { useEffect, useSyncExternalStore } from 'react'
import { getPath, subscribeToPath } from '../lib/navigation'
import { useThemeMode } from '../lib/themeMode'
import { siteOrigin } from '../lib/url'
import { metaFor, renderPage } from './pages'

export function App({ serverPath = '/' }: { serverPath?: string }) {
  const mode = useThemeMode()
  const path = useSyncExternalStore(subscribeToPath, getPath, () =>
    typeof window === 'undefined' ? serverPath : getPath(),
  )

  useEffect(() => {
    const { title, description, robots } = metaFor(path)
    const url = `${siteOrigin}${path}`
    document.title = title
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
    document.querySelector('meta[name="robots"]')?.setAttribute('content', robots)
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', url)
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', title)
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', description)
    document.querySelector('meta[property="og:url"]')?.setAttribute('content', url)
    document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', title)
    document.querySelector('meta[name="twitter:description"]')?.setAttribute('content', description)
  }, [path])

  useEffect(() => {
    const meta = document.querySelector('meta[name="theme-color"]')
    if (!meta) return
    const query = window.matchMedia('(prefers-color-scheme: dark)')
    const paint = () => {
      const dark = mode === 'dark' || (mode === 'system' && query.matches)
      meta.setAttribute('content', dark ? '#000000' : '#ffffff')
    }
    paint()
    query.addEventListener('change', paint)
    return () => query.removeEventListener('change', paint)
  }, [mode])

  return renderPage(path)
}
