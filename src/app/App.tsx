import { useEffect, useState, useSyncExternalStore } from 'react'
import { Theme, type ThemeMode } from '@astryxdesign/core/theme'
import { Heading } from '@astryxdesign/core/Heading'
import { Section } from '@astryxdesign/core/Section'
import { Stack } from '@astryxdesign/core/Stack'
import { Text } from '@astryxdesign/core/Text'
import { SiteFrame } from '../components/layout/SiteFrame'
import { LearnMore } from '../components/motion/LearnMore'
import { BoardPage } from '../pages/BoardPage'
import { HomePage } from '../pages/HomePage'
import { InitiativesPage } from '../pages/InitiativesPage'
import { JournalPage } from '../pages/JournalPage'
import { CongressSitePage } from '../pages/CongressSitePage'
import { MexihcPage } from '../pages/MexihcPage'
import { appleTheme } from '../theme/apple'
import { fromLocation, siteOrigin, toHref } from '../lib/url'

function readThemeMode(): ThemeMode {
  try {
    const value = localStorage.getItem('theme')
    if (value === 'light' || value === 'dark') return value
  } catch {
    /* private mode */
  }
  return 'system'
}

const pages = [
  {
    path: '/',
    title: 'AMexIHC · Asociación Mexicana de Interacción Humano-Computadora',
    description:
      'Asociación Mexicana de Interacción Humano-Computadora. Promueve la investigación, la formación y el desarrollo de tecnologías centradas en las personas. Congreso MexIHC y revista AIHC.',
    page: HomePage,
  },
  {
    path: '/mesa-directiva',
    title: 'Consejo directivo · AMexIHC',
    description:
      'Consejo directivo de AMexIHC: presidencia, secretaría, tesorería, comisaría y vocalía. Mesas de 2011, 2013–2021 y la actual.',
    page: BoardPage,
  },
  {
    path: '/nuestras-iniciativas',
    title: 'Iniciativas · AMexIHC',
    description:
      'Iniciativas de AMexIHC: el congreso MexIHC, la revista AIHC y la vinculación con la comunidad de interacción humano-computadora.',
    page: InitiativesPage,
  },
  {
    path: '/mexihc',
    title: 'MexIHC · AMexIHC',
    description:
      'Conferencia Internacional Mexicana de Interacción Humano-Computadora, el foro bienal de la comunidad.',
    page: MexihcPage,
  },
  {
    path: '/mexihc/sitio-del-congreso',
    title: 'Sitio del congreso · MexIHC',
    description:
      'MexIHC 2026, undécima edición y veinte años de la conferencia. Ediciones anteriores desde 2006.',
    page: CongressSitePage,
  },
  {
    path: '/revista-aihc',
    title: 'Revista AIHC · AMexIHC',
    description:
      'Avances en Interacción Humano-Computadora, revista científica de acceso abierto. ISSN 2594-2352, publicada desde 2016.',
    page: JournalPage,
  },
] as const

function normalize(pathname: string) {
  return fromLocation(pathname)
}

const pathListeners = new Set<() => void>()

function subscribeToPath(onStoreChange: () => void) {
  window.addEventListener('popstate', onStoreChange)
  pathListeners.add(onStoreChange)
  return () => {
    window.removeEventListener('popstate', onStoreChange)
    pathListeners.delete(onStoreChange)
  }
}

function getPathSnapshot() {
  return normalize(window.location.pathname)
}

function notifyPath() {
  pathListeners.forEach((listener) => listener())
}

export function App() {
  const [mode, setMode] = useState<ThemeMode>(readThemeMode)
  const path = useSyncExternalStore(subscribeToPath, getPathSnapshot)
  const match = pages.find((item) => item.path === path)

  useEffect(() => {
    if (path !== '/sitio-del-congreso') return
    window.history.replaceState(null, '', toHref('/mexihc/sitio-del-congreso'))
    notifyPath()
  }, [path])

  useEffect(() => {
    try {
      if (mode === 'system') localStorage.removeItem('theme')
      else localStorage.setItem('theme', mode)
    } catch {
      /* private mode */
    }
  }, [mode])

  useEffect(() => {
    const title = match?.title ?? 'AMexIHC'
    const description =
      match?.description ??
      'Asociación Mexicana de Interacción Humano-Computadora.'
    const url = `${siteOrigin}${path === '/' ? '/' : path}`
    document.title = title
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', url)
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', title)
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', description)
    document.querySelector('meta[property="og:url"]')?.setAttribute('content', url)
    document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', title)
    document.querySelector('meta[name="twitter:description"]')?.setAttribute('content', description)
  }, [match, path])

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

  const Page = match?.page

  return (
    <Theme theme={appleTheme} mode={mode}>
    <SiteFrame path={path} onNavigate={notifyPath} onTheme={setMode}>
      <div id="contenido">
          {Page ? (
            <Page />
          ) : (
            <Section paddingBlock={8} paddingInline={4}>
              <Stack className="measure" direction="vertical" gap={3}>
                <Heading level={1}>Esta página no existe.</Heading>
                <Text color="secondary">La dirección no corresponde a una sección de AMexIHC.</Text>
                <LearnMore href={toHref('/')}>Volver al inicio</LearnMore>
              </Stack>
            </Section>
          )}
        </div>
      </SiteFrame>
    </Theme>
  )
}
