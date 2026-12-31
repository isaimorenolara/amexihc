import { useState, type CSSProperties } from 'react'
import { boardAt, boardSpans, editions, firstIssue, issues, newest, oldest } from '../../content/years'
import { useEnter } from '../../hooks/useEnter'
import { Icon } from '../ui/Icon'
import { More } from '../ui/More'

const years = Array.from({ length: newest - oldest + 1 }, (_, index) => oldest + index)
const column = (year: number) => year - oldest + 1

/** transitions.dev «Number subtle change»: only the digits that changed cross-fade. */
function BigYear({ value }: { value: number }) {
  const [pair, setPair] = useState({ now: value, before: value })
  if (pair.now !== value) setPair({ now: value, before: pair.now })
  const before = String(pair.before)
  return (
    <span
      className="anio-grande t-subtle-number is-animating"
      data-congreso={editions.has(value)}
      style={{ '--subtle-dir': pair.now >= pair.before ? 1 : -1 } as CSSProperties}
      aria-hidden="true"
    >
      {[...String(value)].map((digit, index) =>
        digit === before[index] ? (
          <span key={index}>{digit}</span>
        ) : (
          <span key={`${index}-${value}`} className="t-subtle-slot">
            <span className="t-subtle-old">{before[index]}</span>
            <span className="t-subtle-new">{digit}</span>
          </span>
        ),
      )}
    </span>
  )
}

function noIssue(year: number) {
  return year < firstIssue ? `Se publica desde ${firstIssue}` : 'Sin volumen en el archivo'
}

function noBoard(year: number) {
  return year < boardSpans[0].from ? `La Asociación se constituyó en ${boardSpans[0].from}` : 'Sin registro'
}

/** What happened that year. */
function YearFacts({ year }: { year: number }) {
  const ref = useEnter<HTMLDListElement>(year)
  const edition = editions.get(year)
  const issue = issues.get(year)
  const span = boardAt(year)
  return (
    <dl className="hechos t-text-swap" ref={ref}>
      <dt>
        <Icon name="congreso" size={20} /> Congreso
      </dt>
      <dd>
        {edition ? (
          <>
            <More href={edition.href}>{edition.place}</More>
            <span className="hechos-dato">
              {edition.name}, {edition.dates}
            </span>
          </>
        ) : (
          <span className="hechos-vacio">Sin edición este año</span>
        )}
      </dd>
      <dt>
        <Icon name="revista" size={20} /> Revista
      </dt>
      <dd>
        {issue ? (
          <More href={issue.href}>{issue.label}</More>
        ) : (
          <span className="hechos-vacio">{noIssue(year)}</span>
        )}
      </dd>
      <dt>
        <Icon name="consejo" size={20} /> Mesa
      </dt>
      <dd>
        {span ? (
          <>
            <More href="/mesa-directiva">{span.board.members[0].name}</More>
            <span className="hechos-dato">{span.board.members[0].role}</span>
          </>
        ) : (
          <span className="hechos-vacio">{noBoard(year)}</span>
        )}
      </dd>
    </dl>
  )
}

/** The whole scale in one screen. A native range moves over it, so keyboard and touch come built in. */
export function YearScale() {
  const [year, setYear] = useState(newest)
  const edition = editions.get(year)

  return (
    <section className="regla-seccion" aria-label={`Qué pasó cada año, de ${oldest} a ${newest}`}>
      <BigYear value={year} />
      <YearFacts year={year} />

      <span className="regla">
        <span className="regla-carriles" aria-hidden="true">
          {years.map((item) => (
            <span
              key={item}
              className="regla-anio"
              data-congreso={editions.has(item)}
              data-actual={item === year}
              data-quinto={(item - oldest) % 5 === 0}
              style={{ gridColumn: column(item) }}
            >
              {item}
            </span>
          ))}
          {[...editions.keys()].map((item) => (
            <span key={item} className="regla-congreso" style={{ gridColumn: column(item) }} />
          ))}
          {[...issues.keys()].map((item) => (
            <span key={item} className="regla-revista" style={{ gridColumn: column(item) }} />
          ))}
          {boardSpans.map((span) => (
            <span
              key={span.from}
              className="regla-mesa"
              data-abierta={span.open}
              style={{ gridColumn: `${column(span.from)} / ${column(span.to) + 1}` }}
            />
          ))}
        </span>
        <input
          type="range"
          min={oldest}
          max={newest}
          value={year}
          onChange={(event) => setYear(Number(event.target.value))}
          aria-label="Año"
          aria-valuetext={`${year}: ${edition ? `${edition.name}, ${edition.place}` : 'sin congreso'}`}
        />
      </span>

      <span className="regla-pie">
        <span className="regla-clave">
          <span data-carril="congreso">Congreso</span>
          <span data-carril="revista">Revista</span>
          <span data-carril="mesa">Mesa directiva</span>
        </span>
        <span className="regla-pasos">
          <button type="button" className="t-press" disabled={year === oldest} onClick={() => setYear(year - 1)}>
            <Icon name="anterior" size={18} /> Año anterior
          </button>
          <button type="button" className="t-press" disabled={year === newest} onClick={() => setYear(year + 1)}>
            Año siguiente <Icon name="siguiente" size={18} />
          </button>
        </span>
      </span>
    </section>
  )
}
