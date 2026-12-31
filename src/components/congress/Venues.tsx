import { useState } from 'react'
import { mexihcEditions } from '../../content/site'
import { Icon } from '../ui/Icon'
import { hostStates, otherStates } from './mexico'

const point = (longitude: number, latitude: number) => [(longitude + 117.3) * 0.916 * 35.5, (32.9 - latitude) * 35.5]

type Venue = {
  at: [number, number]
  state: keyof typeof hostStates
  /** Where the guide line ends, out at sea or past the border, and how the year sits there. */
  to: [number, number]
  anchor: 'start' | 'middle' | 'end'
  below?: boolean
}

const venues: Record<string, Venue> = {
  '2026': { at: [-116.6, 31.87], state: 'BCN', to: [-4, 37], anchor: 'end' },
  '2024': { at: [-101.0, 25.42], state: 'COA', to: [690, 265], anchor: 'start' },
  '2018': { at: [-89.62, 20.97], state: 'YUC', to: [900, 388], anchor: 'middle' },
  '2016': { at: [-103.72, 19.24], state: 'COL', to: [382, 485], anchor: 'end' },
  '2014': { at: [-96.67, 16.79], state: 'OAX', to: [671, 634], anchor: 'middle', below: true },
  '2012': { at: [-99.13, 19.43], state: 'CMX', to: [506, 590], anchor: 'end' },
  '2010': { at: [-100.98, 22.15], state: 'SLP', to: [690, 382], anchor: 'start' },
  '2008': { at: [-115.45, 32.62], state: 'BCN', to: [60, -14], anchor: 'middle' },
  '2006': { at: [-98.3, 19.06], state: 'PUE', to: [738, 491], anchor: 'start' },
}

const labelGap = { start: 10, middle: 0, end: -10 }
const online = mexihcEditions.filter(({ year }) => !(year in venues)).toReversed()

/** Host cities on the map next to the list of editions. Pointing at one finds it in the other. */
export function Venues() {
  const [active, setActive] = useState<string>()
  const activeState = active && venues[active]?.state
  const leave = () => setActive(undefined)

  return (
    <>
      {/* The list has the same years, names and links, so the map stays out of the reading order. */}
      <svg className="mapa" viewBox="-125 -64 1145 768" aria-hidden="true">
        <path className="mapa-estado" d={otherStates} />
        {Object.entries(hostStates).map(([state, outline]) => (
          <path key={state} className="mapa-estado mapa-estado--sede" d={outline} data-activo={state === activeState} />
        ))}
        {mexihcEditions.map(({ year, href }) => {
          const venue = venues[year]
          if (!venue) return null
          const [x, y] = point(...venue.at)
          const [toX, toY] = venue.to
          return (
            <a
              key={year}
              href={href}
              target="_blank"
              rel="noreferrer"
              tabIndex={-1}
              className="mapa-sede"
              data-activo={year === active}
              onPointerEnter={() => setActive(year)}
              onPointerLeave={leave}
            >
              <line x1={x} y1={y} x2={toX} y2={toY} />
              <circle className="mapa-toque" cx={x} cy={y} r="24" />
              <circle cx={x} cy={y} r="8" />
              <text
                x={toX + labelGap[venue.anchor]}
                y={toY}
                dy={venue.below ? '0.95em' : venue.anchor === 'middle' ? '-0.25em' : '0.35em'}
                textAnchor={venue.anchor}
              >
                {year}
              </text>
            </a>
          )
        })}
        <text className="mapa-nota" x="-100" y="572">
          En línea
        </text>
        {online.map(({ year, href }, index) => (
          <a
            key={year}
            href={href}
            target="_blank"
            rel="noreferrer"
            tabIndex={-1}
            className="mapa-sede mapa-sede--en-linea"
            data-activo={year === active}
            onPointerEnter={() => setActive(year)}
            onPointerLeave={leave}
          >
            <circle cx={-91 + index * 150} cy="612" r="8" />
            <text x={-72 + index * 150} y="612" dy="0.35em">
              {year}
            </text>
          </a>
        ))}
      </svg>
      <ol>
        {mexihcEditions.map((edition) => (
          <li key={edition.year} data-activo={edition.year === active}>
            <a
              href={edition.href}
              target="_blank"
              rel="noreferrer"
              onPointerEnter={() => setActive(edition.year)}
              onPointerLeave={leave}
              onFocus={() => setActive(edition.year)}
              onBlur={leave}
            >
              <span className="sedes-anio">{edition.year}</span>
              <span className="sedes-lugar">
                {edition.place}
                <span className="sedes-fecha">
                  {edition.name}, {edition.dates}
                </span>
              </span>
              <span className="solo-lector">, se abre en otra pestaña</span>
              <Icon name="afuera" size={20} />
            </a>
          </li>
        ))}
      </ol>
    </>
  )
}
