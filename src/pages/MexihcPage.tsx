import { Heading } from '@astryxdesign/core/Heading'
import { Text } from '@astryxdesign/core/Text'
import { Frame } from '../components/layout/Frame'
import { More } from '../components/ui/More'
import { Venues } from '../components/congress/Venues'
import { mexihcEditions } from '../content/site'

const online = mexihcEditions.filter((edition) => edition.place === 'En línea').length
const cities = new Set(mexihcEditions.map((edition) => edition.place)).size - 1

const formats = [
  { name: 'Investigación', items: ['Artículos revisados por pares', 'Trabajos en progreso', 'Estudios de caso'] },
  { name: 'Actividades', items: ['Talleres', 'Concursos de diseño estudiantil', 'Conferencias magistrales'] },
]

export function MexihcPage({ path }: { path: string }) {
  return (
    <Frame path={path}>
      <section className="banda entrada entrada--congreso">
        <Heading level={1} type="display-1" color="inherit">
          MexIHC
        </Heading>
        <Text as="p" color="inherit">
          Conferencia Internacional Mexicana de Interacción Humano-Computadora. Es el principal foro académico
          y profesional en México para presentar y discutir avances en la disciplina.
        </Text>
        <More href="/mexihc/sitio-del-congreso">Ver todas las ediciones</More>
      </section>

      <section className="banda sedes" aria-labelledby="sedes-titulo">
        <Heading level={2} id="sedes-titulo">
          {`${mexihcEditions.length} ediciones: ${cities} ciudades y ${online} años en línea`}
        </Heading>
        <Venues />
      </section>

      <section className="banda presenta" aria-labelledby="presenta-titulo">
        <Heading level={2} id="presenta-titulo" color="inherit">
          Qué se presenta
        </Heading>
        {formats.map((group) => (
          <section key={group.name} aria-label={group.name}>
            <Heading level={3} color="inherit">
              {group.name}
            </Heading>
            <ul>
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        ))}
      </section>

      <section className="banda ficha" aria-label="Cómo funciona">
        <dl>
          <dt>Quién lo organiza</dt>
          <dd>AMexIHC y el capítulo mexicano de ACM SIGCHI.</dd>
          <dt>Cada cuánto</dt>
          <dd>
            Es bienal y alterna con la Conferencia Latinoamericana de Interacción Humano-Computadora (CLIHC). Las
            ediciones de 2021 y 2022 fueron en línea.
          </dd>
          <dt>A quién reúne</dt>
          <dd>
            A investigadores, académicos, estudiantes y profesionales de IHC y usabilidad, para llevar esos
            avances a la industria, la educación, los videojuegos y las aplicaciones móviles.
          </dd>
        </dl>
      </section>
    </Frame>
  )
}
