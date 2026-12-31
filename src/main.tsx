import { createRoot, hydrateRoot } from 'react-dom/client'
import '@astryxdesign/core/reset.css'
import '@astryxdesign/core/astryx.css'
import './styles/index.css'
import { Root } from './app/Root'
import { loadPage, pages } from './app/pages'
import { getPath, startNavigation } from './lib/navigation'

const root = document.getElementById('root')!

void loadPage(getPath()).then(() => {
  // The build ships every page as HTML; the dev server starts from an empty root.
  if (root.hasChildNodes()) hydrateRoot(root, <Root />)
  else createRoot(root).render(<Root />)
  startNavigation((path) => pages.findIndex((item) => item.path === path), loadPage)
})

// iOS Safari only applies :active while the page has a touch listener.
document.addEventListener('touchstart', () => {}, { passive: true })
