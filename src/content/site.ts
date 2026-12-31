export type Member = {
  role: string
  name: string
  org?: string
}

export type BoardPeriod = {
  id: string
  label: string
  summary: string
  members: Member[]
}

export const nav = [
  { href: '/', label: 'Inicio' },
  { href: '/mesa-directiva', label: 'Consejo' },
  { href: '/nuestras-iniciativas', label: 'Iniciativas' },
  { href: '/mexihc', label: 'MexIHC' },
  { href: '/revista-aihc', label: 'Revista' },
] as const

/** Segundo nivel del menú del teléfono, dentro de Iniciativas. */
export const initiativesNav = [
  { href: '/nuestras-iniciativas', label: 'Nuestras iniciativas' },
  { href: '/mexihc', label: 'Congreso MexIHC' },
  { href: '/mexihc/sitio-del-congreso', label: 'Ediciones del congreso' },
  { href: '/revista-aihc', label: 'Revista AIHC' },
]

export const footerPages = [
  { href: '/mesa-directiva', label: 'Consejo directivo' },
  { href: '/nuestras-iniciativas', label: 'Iniciativas' },
  { href: '/mexihc', label: 'Congreso MexIHC' },
  { href: '/mexihc/sitio-del-congreso', label: 'Ediciones del congreso' },
  { href: '/revista-aihc', label: 'Revista AIHC' },
]

export const footerSites = [
  { href: 'https://www.mexihc.org/2026/', label: 'MexIHC 2026', host: 'mexihc.org' },
  { href: 'https://revistaaihc.mx/', label: 'Revista AIHC', host: 'revistaaihc.mx' },
  { href: 'https://www.acm.org', label: 'ACM', host: 'acm.org' },
]

export const social = [
  { href: 'https://www.facebook.com/AMexIHC', label: 'Facebook', icon: 'facebook' },
  { href: 'https://x.com/mexihc', label: 'X', icon: 'x' },
] as const

export const boards: BoardPeriod[] = [
  {
    id: '2011',
    label: '2011',
    summary:
      'Primera mesa directiva, al constituirse la Asociación el 17 de diciembre de 2011 en Soledad de Graciano Sánchez, San Luis Potosí, ante el notario público número 23.',
    members: [
      { role: 'Presidente', name: 'Dr. Eduardo H. Calvillo Gámez' },
      { role: 'Secretario', name: 'Dr. Alfredo Sánchez Huitrón' },
      { role: 'Tesorero', name: 'Dr. Víctor M. González y González' },
      { role: 'Vocal', name: 'Dr. Erick López Ornelas' },
      { role: 'Comisario', name: 'M.C. Cuauhtémoc Rivera Loaiza' },
    ],
  },
  {
    id: '2013',
    label: '2013–2021',
    summary:
      'En este periodo se consolidó la continuidad del congreso, se fortaleció la revista científica y se amplió la participación nacional e internacional de la comunidad mexicana de IHC.',
    members: [
      {
        role: 'Presidente',
        name: 'Dr. Luis A. Castro',
        org: 'Instituto Tecnológico de Sonora',
      },
      {
        role: 'Secretaria',
        name: 'Dra. Marcela D. Rodríguez',
        org: 'Universidad Autónoma de Baja California',
      },
      {
        role: 'Tesorero',
        name: 'Mtro. Mario Moreno',
        org: 'Universidad Tecnológica de la Mixteca',
      },
      {
        role: 'Vocal',
        name: 'Mtro. Pedro C. Santana',
        org: 'Universidad de Colima',
      },
      { role: 'Comisaria', name: 'Dra. Mónica Tentori', org: 'CICESE' },
    ],
  },
  {
    id: 'actual',
    label: 'Actual',
    summary: 'Consejo directivo en funciones.',
    members: [
      {
        role: 'Presidente',
        name: 'Dr. Pedro César Santana Mancilla',
        org: 'Universidad de Colima',
      },
      {
        role: 'Secretaria',
        name: 'Dra. Laura Sanely Gaytán Lugo',
        org: 'Universidad de Colima',
      },
      {
        role: 'Tesorero',
        name: 'Dr. Luis A. Castro',
        org: 'Instituto Tecnológico de Sonora',
      },
      {
        role: 'Comisaria',
        name: 'Dra. Lizbeth Olivia Escobedo Bravo',
        org: 'Dalhousie University',
      },
      { role: 'Vocal', name: 'Dr. Cuauhtémoc Rivera Loaiza' },
    ],
  },
]

export const currentBoard = boards[2]

export type Edition = {
  year: string
  name: string
  place: string
  dates: string
  href: string
  english?: string
}

/** Sede y fechas, según el sitio de cada edición. */
export const mexihcEditions: Edition[] = [
  {
    year: '2026',
    name: 'XI edición',
    place: 'Ensenada, Baja California',
    dates: '27 al 30 de octubre',
    href: 'https://www.mexihc.org/2026/',
  },
  {
    year: '2024',
    name: 'X edición',
    place: 'Saltillo, Coahuila',
    dates: '6 al 8 de noviembre',
    href: 'https://www.mexihc.org/2024/',
  },
  {
    year: '2022',
    name: 'IX edición',
    place: 'En línea',
    dates: '16 al 18 de noviembre',
    href: 'https://www.mexihc.org/2022/',
  },
  {
    year: '2021',
    name: 'VIII edición',
    place: 'En línea',
    dates: '1 al 3 de diciembre',
    href: 'https://www.mexihc.org/2021/',
  },
  {
    year: '2018',
    name: 'VII edición',
    place: 'Mérida, Yucatán',
    dates: '29 al 31 de octubre',
    href: 'https://www.mexihc.org/2018/',
  },
  {
    year: '2016',
    name: 'VI edición',
    place: 'Colima, Colima',
    dates: '21 al 23 de septiembre',
    href: 'https://www.mexihc.org/2016/',
  },
  {
    year: '2014',
    name: 'V Congreso',
    place: 'Ocotlán, Oaxaca',
    dates: '3 al 5 de noviembre',
    href: 'https://www.mexihc.org/2014/ES/',
    english: 'https://www.mexihc.org/2014/EN/',
  },
  {
    year: '2012',
    name: 'IV Congreso',
    place: 'Ciudad de México',
    dates: '3 al 5 de octubre',
    href: 'https://www.mexihc.org/2012/',
  },
  {
    year: '2010',
    name: 'Tercer Taller',
    place: 'San Luis Potosí',
    dates: '8 al 10 de noviembre',
    href: 'https://www.mexihc.org/2010/',
  },
  {
    year: '2008',
    name: 'Segundo Taller',
    place: 'Mexicali, Baja California',
    dates: '6 y 7 de octubre',
    href: 'https://www.mexihc.org/2008/',
  },
  {
    year: '2006',
    name: 'Primer Taller',
    place: 'Cholula, Puebla',
    dates: '24 y 25 de octubre',
    href: 'https://www.mexihc.org/2006/',
  },
]

/** Números publicados. El archivo de la revista no muestra 2017 ni 2019: por verificar, no inventar. */
export const journalIssues = [
  { year: '2026', label: 'Vol. 11', href: 'https://revistaaihc.mx/index.php/aihc/issue/view/9' },
  { year: '2025', label: 'Vol. 10', href: 'https://revistaaihc.mx/index.php/aihc/issue/view/8' },
  { year: '2024', label: 'Vol. 9', href: 'https://revistaaihc.mx/index.php/aihc/issue/view/7' },
  { year: '2023', label: 'Vol. 8', href: 'https://revistaaihc.mx/index.php/aihc/issue/view/6' },
  { year: '2022', label: 'Vol. 7', href: 'https://revistaaihc.mx/index.php/aihc/issue/view/5' },
  { year: '2021', label: 'Vol. 6', href: 'https://revistaaihc.mx/index.php/aihc/issue/view/4' },
  { year: '2020', label: 'Vol. 5', href: 'https://revistaaihc.mx/index.php/aihc/issue/view/ihc2020' },
  { year: '2018', label: 'Vol. 3', href: 'https://revistaaihc.mx/index.php/aihc/issue/view/mexihc2018' },
  { year: '2016', label: 'Vol. 1', href: 'https://revistaaihc.mx/index.php/aihc/issue/view/mexihc2016' },
]

export const journalIssue = {
  label: 'Vol. 11, núm. 1',
  published: '30 de noviembre de 2026',
  href: 'https://revistaaihc.mx/index.php/aihc/issue/view/9',
  articles: [
    {
      title: 'Aggressive Driving Behaviors and Immediate Auditory Feedback: A Study in the Wild',
      authors:
        'Wilber Flores Preciado, Luis A. Castro, Cynthia Beatriz Pérez Castro y Jesus Rigoberto Villavicencio Navarro',
      href: 'https://revistaaihc.mx/index.php/aihc/article/view/199',
    },
    {
      title:
        'Conversational agents to improve medication habits among older adults in Mexico: a feasibility study',
      authors:
        'Maribel Valenzuela Beltrán, Marcela D. Rodríguez, Victoria Meza-Kubo y Gilberto Manuel Galindo-Aldana',
      href: 'https://revistaaihc.mx/index.php/aihc/article/view/206',
    },
  ],
}

export const journalPartners = [
  {
    name: 'SECIHTI',
    href: 'https://www.secihti.mx/snpcyh/',
    src: '/partners/secihti.svg',
    width: 803,
    height: 97,
  },
  {
    name: 'OpenAIRE',
    href: 'https://explore.openaire.eu/search/dataprovider?datasourceId=issn__online::2fd7392d083c30fb7f60fe74882f7d9a',
    src: '/partners/openaire.svg',
    width: 302,
    height: 107,
  },
  {
    name: 'Latindex',
    href: 'https://www.latindex.org/latindex/ficha/29819',
    src: '/partners/latindex.svg',
    width: 1200,
    height: 428,
  },
  {
    name: 'Dialnet',
    href: 'https://dialnet.unirioja.es/servlet/revista?codigo=28837',
    src: '/partners/dialnet.svg',
    width: 999,
    height: 209,
  },
  {
    name: 'Dimensions',
    href: 'https://app.dimensions.ai/discover/publication?search_mode=content&or_facet_source_title=jour.1406900',
    src: '/partners/dimensions.svg',
    width: 839,
    height: 129,
  },
  {
    name: 'Crossref',
    href: 'https://search.crossref.org/search/works?q=2594-2352&from_ui=yes',
    src: '/partners/crossref.svg',
    width: 200,
    height: 68,
  },
  {
    name: 'LatinREV',
    href: 'https://latinrev.flacso.org.ar/revistas/avances-interaccion-humano-computadora',
    src: '/partners/latinrev.webp',
    width: 432,
    height: 160,
  },
  {
    name: 'Exaly',
    href: 'https://exaly.com/journal/127203/avances-en-interaccin-humano-computadora',
    src: '/partners/exaly.svg',
    width: 512,
    height: 128,
  },
  {
    name: 'Scilit',
    href: 'https://www.scilit.com/sources/110072',
    src: '/partners/scilit.svg',
    width: 401,
    height: 142,
  },
] as const
