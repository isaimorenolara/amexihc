import { useState, type CSSProperties } from 'react'
import { Heading } from '@astryxdesign/core/Heading'
import { Text } from '@astryxdesign/core/Text'
import type { Edition } from '../../content/site'
import { boardSpans, editions, issues, newest, oldest } from '../../content/years'
import { useEnter } from '../../hooks/useEnter'
import { toHref } from '../../lib/url'
import { LineSidebar } from '../ui/LineSidebar'
import { RubberSegment } from '../ui/RubberSegment'

const lanes = [
  { value: 'todo', label: 'Todo' },
  { value: 'congreso', label: 'Congreso' },
  { value: 'revista', label: 'Revista' },
  { value: 'mesa', label: 'Mesa' },
] as const

type Lane = (typeof lanes)[number]['value']

const years = Array.from({ length: newest - oldest + 1 }, (_, index) => newest - index)

/** Boards by the row where they start, from the newest year down. */
const boardRows = new Map(boardSpans.map((span) => [span.to, { ...span, rows: span.to - span.from + 1 }]))

const covered = new Set(
  [...boardRows].flatMap(([top, { rows }]) => Array.from({ length: rows - 1 }, (_, index) => top - index - 1)),
)

const rulerItems = years.map((year) => ({ id: `a${year}`, label: String(year), long: editions.has(year) }))

/** «6 al 8 de noviembre» as «6 al 8 nov», for narrow columns. */
const shortDates = (dates: string) => dates.replace(/ de (\p{L}{3})\p{L}*$/u, ' $1')

function CongressMarks({ edition }: { edition: Edition }) {
  const [city, region] = edition.place.split(', ')
  return (
    <span className="marcas">
      <a className="marca marca--congreso" href={edition.href} target="_blank" rel="noreferrer">
        <span className="marca-titulo">
          {city}
          {region && region !== city ? <span className="marca-extra">, {region}</span> : null}
        </span>
        <span className="marca-dato">
          <span className="marca-extra">{edition.name}, </span>
          <span className="fecha-larga">{edition.dates}</span>
          <span className="fecha-corta">{shortDates(edition.dates)}</span>
        </span>
        <span className="solo-lector">, sitio de MexIHC {edition.year}, se abre en otra pestaña</span>
      </a>
      {edition.english ? (
        <a className="marca marca--congreso marca--idioma" href={edition.english} target="_blank" rel="noreferrer">
          <span className="marca-dato">Inglés</span>
          <span className="solo-lector">, sitio de MexIHC {edition.year}, se abre en otra pestaña</span>
        </a>
      ) : null}
    </span>
  )
}

/** The calendar 2006–2026. A plain table of links: it reads and works without JavaScript. */
export function YearTable() {
  const [lane, setLane] = useState<Lane>('todo')
  const table = useEnter<HTMLTableElement>(lane)

  return (
    <section className="escala-seccion" aria-labelledby="escala-titulo">
      <header className="escala-control">
        <Heading level={2} id="escala-titulo">
          {`De ${newest} a ${oldest}, un renglón por año`}
        </Heading>
        <Text as="p" className="escala-ayuda">
          Cada bloque abre el sitio de esa edición o ese volumen, en otra pestaña.
        </Text>
        <RubberSegment label="Qué mostrar en la escala" items={lanes} value={lane} onChange={setLane} />
      </header>

      <table className="escala t-text-swap" ref={table} data-carril={lane}>
        <caption className="solo-lector">
          Congresos, volúmenes de la revista y mesas directivas de cada año, de {newest} a {oldest}
        </caption>
        <thead>
          <tr>
            <th scope="col" aria-label="Año">
              <span className="escala-anio">Año</span>
              <select
                className="escala-salto"
                aria-label="Ir a un año"
                value=""
                onChange={(event) => {
                  window.location.hash = event.target.value
                }}
              >
                <option value="">Año</option>
                {years.map((year) => (
                  <option key={year} value={`a${year}`}>
                    {year}
                  </option>
                ))}
              </select>
            </th>
            <th scope="col" className="congreso">
              Congreso
            </th>
            <th scope="col" className="revista">
              Revista
            </th>
            <th scope="col" className="mesa">
              Mesa<span className="ancho"> directiva</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {years.map((year) => {
            const edition = editions.get(year)
            const issue = issues.get(year)
            const span = boardRows.get(year)
            return (
              <tr key={year} id={`a${year}`}>
                <th scope="row" data-congreso={Boolean(edition)} data-revista={Boolean(issue)}>
                  {year}
                </th>
                <td className="congreso">{edition ? <CongressMarks edition={edition} /> : null}</td>
                <td className="revista">
                  {issue ? (
                    <a className="marca marca--revista" href={issue.href} target="_blank" rel="noreferrer">
                      <span className="marca-titulo">{issue.label}</span>
                      <span className="marca-dato solo-carril">Abrir en revistaaihc.mx</span>
                      <span className="solo-lector">
                        {' '}
                        de la revista AIHC, {year}, se abre en otra pestaña
                      </span>
                    </a>
                  ) : null}
                </td>
                {covered.has(year) ? null : (
                  <td className="mesa" rowSpan={span?.rows}>
                    {span ? (
                      <a
                        className="marca marca--mesa"
                        data-abierta={span.open}
                        href={toHref('/mesa-directiva')}
                        style={{ '--filas': span.rows } as CSSProperties}
                      >
                        <span className="marca-fija">
                          <span className="marca-titulo">{span.label}</span>
                          <span className="marca-dato solo-carril">
                            {span.board.members[0].role}: {span.board.members[0].name}
                          </span>
                        </span>
                      </a>
                    ) : null}
                  </td>
                )}
              </tr>
            )
          })}
        </tbody>
      </table>

      <LineSidebar label="Ir a un año" items={rulerItems} />
    </section>
  )
}
