// Adapted from React Bits (https://reactbits.dev), LogoLoop-TS-CSS. Copyright (c) 2026 David Haz,
// MIT + Commons Clause. Changes: only the straight line stays, with its pause on hover and focus, and its
// drag. Adds optical sizes and a still grid without scripts or with reduced motion.
import { useEffect, useRef, type CSSProperties } from 'react'

type Logo = { name: string; href: string; src: string; width: number; height: number }

const SPEED = 45
const DRAG_THRESHOLD = 6
// ponytail: three copies fill screens up to about 4000 px; measure the row if wider ones matter.
const COPIES = [0, 1, 2]

/** Moves the track. Returns the cleanup. */
function run(root: HTMLElement, track: HTMLElement) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const lists = track.children as HTMLCollectionOf<HTMLElement>
  const events = new AbortController()
  const { signal } = events
  let offset = 0
  let velocity = 0
  let frame = 0
  let last = 0
  let visible = false
  let hovered = false
  let focused = false
  let dragged = false
  let drag: { x: number; from: number; active: boolean; lastX: number; lastT: number } | null = null

  const place = (next: number) => {
    const period = lists[1].offsetLeft - lists[0].offsetLeft
    if (period > 0) offset = ((next % period) + period) % period
    track.style.transform = `translate3d(${-offset}px, 0, 0)`
  }

  const step = (now: number) => {
    const seconds = Math.min(0.1, (now - last) / 1000)
    last = now
    if (!drag?.active) {
      const still = hovered || focused
      velocity += ((still ? 0 : SPEED) - velocity) * (1 - Math.exp(-seconds / 0.3))
      if (!focused) place(offset + velocity * seconds)
    }
    frame = requestAnimationFrame(step)
  }

  const update = () => {
    cancelAnimationFrame(frame)
    if (!visible || reduced.matches) return
    last = performance.now()
    frame = requestAnimationFrame(step)
  }

  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    update()
  })
  observer.observe(root)
  reduced.addEventListener('change', update, { signal })

  root.addEventListener('pointerenter', (event) => (hovered = event.pointerType === 'mouse'), { signal })
  root.addEventListener('pointerleave', () => (hovered = false), { signal })
  root.addEventListener(
    'pointerdown',
    (event) => {
      dragged = false
      if (event.button !== 0 || reduced.matches) return
      drag = { x: event.clientX, from: offset, active: false, lastX: event.clientX, lastT: event.timeStamp }
    },
    { signal },
  )
  root.addEventListener(
    'pointermove',
    (event) => {
      if (!drag) return
      if (!drag.active) {
        if (Math.abs(event.clientX - drag.x) < DRAG_THRESHOLD) return
        drag.active = dragged = true
        drag.x = event.clientX
        drag.from = offset
        root.setPointerCapture(event.pointerId)
      }
      const elapsed = (event.timeStamp - drag.lastT) / 1000
      if (elapsed > 0) velocity = Math.max(-2000, Math.min(2000, (drag.lastX - event.clientX) / elapsed))
      drag.lastX = event.clientX
      drag.lastT = event.timeStamp
      place(drag.from - (event.clientX - drag.x))
    },
    { signal },
  )
  const release = () => (drag = null)
  root.addEventListener('pointerup', release, { signal })
  root.addEventListener('pointercancel', release, { signal })
  // A drag that ends over a logo does not open it.
  root.addEventListener(
    'click',
    (event) => {
      if (dragged) event.preventDefault()
      dragged = false
    },
    { signal, capture: true },
  )
  root.addEventListener('dragstart', (event) => event.preventDefault(), { signal })

  // The keyboard walks the first copy, and each logo comes into view.
  root.addEventListener(
    'focusin',
    (event) => {
      const link = event.target as HTMLElement
      if (reduced.matches || !link.matches(':focus-visible')) return
      focused = true
      velocity = 0
      const item = link.parentElement as HTMLElement
      place(Math.max(0, item.offsetLeft - (root.clientWidth - item.offsetWidth) / 2))
    },
    { signal },
  )
  root.addEventListener('focusout', () => (focused = false), { signal })

  return () => {
    events.abort()
    observer.disconnect()
    cancelAnimationFrame(frame)
  }
}

export function LogoLoop({ label, logos }: { label: string; logos: readonly Logo[] }) {
  const root = useRef<HTMLElement>(null)
  const track = useRef<HTMLElement>(null)

  useEffect(() => run(root.current!, track.current!), [])

  return (
    <section className="logo-loop" ref={root} aria-label={label}>
      <section className="logo-loop__track" ref={track}>
        {COPIES.map((copy) => (
          <ul key={copy} aria-hidden={copy > 0 || undefined}>
            {logos.map((logo) => (
              <li key={logo.name}>
                <a href={logo.href} target="_blank" rel="noreferrer" tabIndex={copy > 0 ? -1 : undefined}>
                  <img
                    src={logo.src}
                    alt={logo.name}
                    width={logo.width}
                    height={logo.height}
                    // Same area for every logo: the wider it is, the lower.
                    style={{ '--alto': (1 / Math.sqrt(logo.width / logo.height)).toFixed(3) } as CSSProperties}
                    fetchPriority="low"
                    decoding="async"
                  />
                  <span className="solo-lector">, se abre en otra pestaña</span>
                </a>
              </li>
            ))}
          </ul>
        ))}
      </section>
    </section>
  )
}
