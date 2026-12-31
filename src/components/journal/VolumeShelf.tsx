import { useRef, type CSSProperties } from 'react'
import { firstIssue, issues, newest } from '../../content/years'

const years = Array.from({ length: newest - firstIssue + 1 }, (_, index) => firstIssue + index)

/** One spine per volume; years without one stay as a gap. Lift: transitions.dev «Avatar group hover». */
export function VolumeShelf() {
  const shelf = useRef<HTMLOListElement>(null)

  const lift = (active: number | null) => {
    if (!shelf.current) return
    const styles = getComputedStyle(document.documentElement)
    const number = (name: string) => parseFloat(styles.getPropertyValue(name))
    const ease = styles.getPropertyValue(active === null ? '--avatar-ease-out' : '--avatar-ease-in')
    shelf.current.querySelectorAll<HTMLElement>('.t-avatar').forEach((spine) => {
      const distance = Math.abs(Number(spine.dataset.lugar) - (active ?? 0))
      const shift = active === null ? 0 : number('--avatar-lift') * number('--avatar-falloff') ** distance
      spine.style.transitionTimingFunction = ease
      spine.style.setProperty('--shift', `${shift.toFixed(3)}px`)
    })
  }

  return (
    <ol className="estante t-avatar-group" ref={shelf} onPointerLeave={() => lift(null)}>
      {years.map((year, index) => {
        const issue = issues.get(year)
        return (
          <li key={year}>
            {issue ? (
              <a
                className="lomo t-avatar"
                data-lugar={index}
                href={issue.href}
                target="_blank"
                rel="noreferrer"
                style={{ '--lugar': index } as CSSProperties}
                onPointerEnter={(event) => event.pointerType === 'mouse' && lift(index)}
              >
                <span className="lomo-volumen">{issue.label}</span>
                <span className="lomo-anio">{year}</span>
                <span className="solo-lector">, se abre en otra pestaña</span>
              </a>
            ) : (
              <span className="lomo lomo--vacio">
                <span className="lomo-volumen">Sin volumen</span>
                <span className="lomo-anio">{year}</span>
              </span>
            )}
          </li>
        )
      })}
    </ol>
  )
}
