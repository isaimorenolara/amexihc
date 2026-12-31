import { withTransition } from './transition'
import { fromLocation } from './url'

const listeners = new Set<() => void>()
const read = () => fromLocation(window.location.pathname)
let current = typeof window === 'undefined' ? '/' : read()

export function subscribeToPath(onStoreChange: () => void) {
  listeners.add(onStoreChange)
  return () => {
    listeners.delete(onStoreChange)
  }
}

/** The path on screen. It changes once the code of the next page has arrived. */
export function getPath() {
  return current
}

/** Moves between our own pages without reloading the document. `order` is -1 for any other address. */
export function startNavigation(order: (path: string) => number, load: (path: string) => Promise<void>) {
  const show = async (path: string, arrive?: () => void) => {
    try {
      await load(path)
    } catch {
      window.location.reload()
      return
    }
    // A later click or Back may have won while this page was loading.
    if (read() !== path) return
    await withTransition(order(path) < order(current) ? 'atras' : 'adelante', async () => {
      current = path
      listeners.forEach((listener) => listener())
      // React commits in the microtask it has just queued.
      await null
      arrive?.()
    })
  }

  window.addEventListener('popstate', () => {
    if (read() !== current) void show(read())
  })

  document.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.button !== 0) return
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    const link = event.target instanceof Element ? event.target.closest('a') : null
    // Links inside an SVG are not HTML anchors; the browser follows them.
    if (!(link instanceof HTMLAnchorElement) || !link.href || link.target === '_blank' || link.hasAttribute('download')) return
    const url = new URL(link.href)
    const target = fromLocation(url.pathname)
    if (url.origin !== window.location.origin || url.hash || order(target) < 0) return
    event.preventDefault()
    if (target === current) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
      return
    }
    window.history.pushState(null, '', url)
    void show(target, () => {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
      document.getElementById('contenido')?.focus({ preventScroll: true })
    })
  })
}
