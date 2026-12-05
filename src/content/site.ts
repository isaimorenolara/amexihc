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
  { href: '/', label: 'Acerca de' },
  { href: '/mesa-directiva', label: 'Consejo' },
  { href: '/nuestras-iniciativas', label: 'Iniciativas' },
  { href: '/mexihc', label: 'MexIHC' },
  { href: '/revista-aihc', label: 'Revista' },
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

export const mexihc2026 = 'https://www.mexihc.org/2026/'

export const mexihcEditions = [
  {
    year: '2026',
    title: 'MexIHC 2026',
    note: 'Edición concluida',
    href: 'https://www.mexihc.org/2026/',
  },
  { year: '2024', title: 'MexIHC 2024', href: 'https://www.mexihc.org/2024/' },
  { year: '2022', title: 'MexIHC 2022', href: 'https://www.mexihc.org/2022/' },
  { year: '2021', title: 'MexIHC 2021', href: 'https://www.mexihc.org/2021/' },
  { year: '2018', title: 'MexIHC 2018', href: 'https://www.mexihc.org/2018/' },
  { year: '2016', title: 'MexIHC 2016', href: 'https://www.mexihc.org/2016/' },
  {
    year: '2014',
    title: 'MexIHC 2014',
    links: [
      { label: 'En inglés', href: 'https://www.mexihc.org/2014/EN/' },
      { label: 'En español', href: 'https://www.mexihc.org/2014/ES/' },
    ],
  },
  { year: '2012', title: 'MexIHC 2012', href: 'https://www.mexihc.org/2012/' },
  { year: '2010', title: 'MexIHC 2010', href: 'https://www.mexihc.org/2010/' },
  { year: '2008', title: 'MexIHC 2008', href: 'https://www.mexihc.org/2008/' },
  { year: '2006', title: 'MexIHC 2006', href: 'https://www.mexihc.org/2006/' },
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
  { name: 'SECIHTI', href: 'https://www.secihti.mx/snpcyh/', src: '/partners/secihti.svg', width: 803, height: 97 },
  {
    name: 'OpenAIRE',
    href: 'https://explore.openaire.eu/search/dataprovider?datasourceId=issn__online::2fd7392d083c30fb7f60fe74882f7d9a',
    src: '/partners/openaire.svg',
    width: 30184,
    height: 10745,
  },
  { name: 'Latindex', href: 'https://www.latindex.org/latindex/ficha/29819', src: '/partners/latindex.svg', width: 1200, height: 428 },
  { name: 'Dialnet', href: 'https://dialnet.unirioja.es/servlet/revista?codigo=28837', src: '/partners/dialnet.svg', width: 999, height: 209 },
  {
    name: 'Dimensions',
    href: 'https://app.dimensions.ai/discover/publication?search_mode=content&or_facet_source_title=jour.1406900',
    src: '/partners/dimensions.svg',
    width: 839,
    height: 129,
  },
  { name: 'Crossref', href: 'https://search.crossref.org/search/works?q=2594-2352&from_ui=yes', src: '/partners/crossref.svg', width: 200, height: 68 },
  {
    name: 'LatinREV',
    href: 'https://latinrev.flacso.org.ar/revistas/avances-interaccion-humano-computadora',
    src: '/partners/latinrev.png',
    width: 2061,
    height: 763,
  },
  { name: 'Exaly', href: 'https://exaly.com/journal/127203/avances-en-interaccin-humano-computadora', src: '/partners/exaly.svg', width: 512, height: 128 },
  { name: 'Scilit', href: 'https://www.scilit.com/sources/110072', src: '/partners/scilit.svg', width: 401, height: 142 },
] as const
