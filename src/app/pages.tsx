import type { ComponentType } from 'react'
import { HomePage } from '../pages/HomePage'

type Page = ComponentType<{ path: string }>

export const pages = [
  {
    path: '/',
    title: 'AMexIHC · Asociación Mexicana de Interacción Humano-Computadora',
    description:
      'Asociación Mexicana de Interacción Humano-Computadora. Promueve la investigación, la formación y el desarrollo de tecnologías centradas en las personas. Congreso MexIHC y revista AIHC.',
    load: async (): Promise<Page> => HomePage,
  },
  {
    path: '/mesa-directiva',
    title: 'Consejo directivo · AMexIHC',
    description:
      'Consejo directivo de AMexIHC: presidencia, secretaría, tesorería, comisaría y vocalía. Mesas de 2011, 2013–2021 y la actual.',
    load: (): Promise<Page> => import('../pages/BoardPage').then((module) => module.BoardPage),
  },
  {
    path: '/nuestras-iniciativas',
    title: 'Iniciativas · AMexIHC',
    description:
      'Iniciativas de AMexIHC: el congreso MexIHC, la revista AIHC y la vinculación con la comunidad de interacción humano-computadora.',
    load: (): Promise<Page> => import('../pages/InitiativesPage').then((module) => module.InitiativesPage),
  },
  {
    path: '/mexihc',
    title: 'MexIHC · AMexIHC',
    description:
      'Conferencia Internacional Mexicana de Interacción Humano-Computadora, el foro bienal de la comunidad.',
    load: (): Promise<Page> => import('../pages/MexihcPage').then((module) => module.MexihcPage),
  },
  {
    path: '/mexihc/sitio-del-congreso',
    title: 'Sitio del congreso · MexIHC',
    description:
      'MexIHC 2026, undécima edición y veinte años de la conferencia. Ediciones anteriores desde 2006.',
    load: (): Promise<Page> => import('../pages/CongressSitePage').then((module) => module.CongressSitePage),
  },
  {
    path: '/revista-aihc',
    title: 'Revista AIHC · AMexIHC',
    description:
      'Avances en Interacción Humano-Computadora, revista científica de acceso abierto. ISSN 2594-2352, publicada desde 2016.',
    load: (): Promise<Page> => import('../pages/JournalPage').then((module) => module.JournalPage),
  },
]

const loadMissing = (): Promise<Page> => import('../pages/NotFoundPage').then((module) => module.NotFoundPage)
const missing = ''
const loaded = new Map<string, Page>()
const keyOf = (path: string) => (pages.some((item) => item.path === path) ? path : missing)

/** Brings the code of a page. Call it before rendering that path. */
export async function loadPage(path: string) {
  const key = keyOf(path)
  if (loaded.has(key)) return
  loaded.set(key, await (pages.find((item) => item.path === key)?.load ?? loadMissing)())
}

export function renderPage(path: string) {
  const Page = loaded.get(keyOf(path))
  return Page ? <Page path={path} /> : null
}

/** Title, description and indexing for a path. Used in the browser and by the prerender. */
export function metaFor(path: string) {
  const match = pages.find((item) => item.path === path)
  return {
    title: match?.title ?? 'Página no encontrada · AMexIHC',
    description: match?.description ?? 'Asociación Mexicana de Interacción Humano-Computadora.',
    robots: match ? 'index,follow' : 'noindex',
  }
}
