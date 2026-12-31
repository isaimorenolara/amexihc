import { Heading } from '@astryxdesign/core/Heading'
import { Text } from '@astryxdesign/core/Text'
import { Frame } from '../components/layout/Frame'
import { More } from '../components/ui/More'
import { mexihcEditions } from '../content/site'

const [latest, ...previous] = mexihcEditions

const topics = [
  'Inteligencia artificial en IHC',
  'interfaces inteligentes',
  'evaluación',
  'diseño de interfaces',
  'accesibilidad',
  'ética',
  'cognición',
  'educación',
  'investigación interdisciplinaria',
]

const audience = [
  { title: 'Investigadores', detail: 'Comunidades académicas de IHC.' },
  { title: 'Profesores y estudiantes', detail: 'De posgrado.' },
  { title: 'Estudiantes de licenciatura', detail: 'Quienes se inician en IHC.' },
  { title: 'Profesionales', detail: 'Diseño de interacción y usabilidad.' },
]

export function CongressSitePage({ path }: { path: string }) {
  return (
    <Frame path={path}>
      <section className="banda edicion">
        <Heading level={1} type="display-1">
          <span className="edicion-nombre">MexIHC</span> <span className="edicion-anio">{latest.year}</span>
        </Heading>
        <Text as="p">
          La undécima edición se celebró en {latest.place}, del {latest.dates}. Ya concluyó; su sitio sigue
          abierto.
        </Text>
        <More href={latest.href}>Abrir el sitio de {latest.year}</More>
        <Text as="p">
          Con ella se cumplieron veinte años de la conferencia. En ese tiempo impulsó el intercambio de
          resultados científicos y su aplicación en la industria, la educación, los videojuegos y las
          aplicaciones móviles.
        </Text>
      </section>

      <section className="banda archivo" id="archivo" aria-labelledby="archivo-titulo">
        <Heading level={2} id="archivo-titulo" color="inherit">
          Ediciones anteriores
        </Heading>
        <ol>
          {previous.map((edition) => (
            <li key={edition.year}>
              <a href={edition.href} target="_blank" rel="noreferrer">
                <span className="archivo-anio">{edition.year}</span>
                <span className="archivo-sede">{edition.place}</span>
                <span className="archivo-dato">
                  {edition.name}, {edition.dates}
                </span>
                <span className="solo-lector">, se abre en otra pestaña</span>
              </a>
              {edition.english ? (
                <a className="archivo-idioma" href={edition.english} target="_blank" rel="noreferrer">
                  En inglés<span className="solo-lector">, edición {edition.year}, se abre en otra pestaña</span>
                </a>
              ) : null}
            </li>
          ))}
        </ol>
      </section>

      <section className="banda temas" aria-labelledby="temas-titulo">
        <Heading level={2} id="temas-titulo">
          De qué se habla
        </Heading>
        <ul>
          {topics.map((topic) => (
            <li key={topic}>{topic}</li>
          ))}
        </ul>
      </section>

      <section className="banda publico" aria-labelledby="publico-titulo">
        <Heading level={2} id="publico-titulo">
          Para quién es
        </Heading>
        {audience.map((item) => (
          <Text as="p" key={item.title}>
            <strong>{item.title}.</strong> {item.detail}
          </Text>
        ))}
      </section>
    </Frame>
  )
}
