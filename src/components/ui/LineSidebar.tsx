// Adapted from React Bits (https://reactbits.dev), LineSidebar-TS-CSS. Copyright (c) 2026 David Haz,
// MIT + Commons Clause. Changes: real links instead of clickable list items, the active item follows the
// scroll, ticks have two lengths like a ruler, and it stays still under prefers-reduced-motion.
import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react'

export type LineSidebarItem = { id: string; label: string; long: boolean }

const radius = 72
const smoothing = 0.03

export function LineSidebar({ label, items }: { label: string; items: LineSidebarItem[] }) {
  const itemRefs = useRef<(HTMLLIElement | null)[]>([])
  const targets = useRef<number[]>([])
  const current = useRef<number[]>([])
  const frame = useRef(0)
  const [active, setActive] = useState(items[0]?.id)

  // One loop eases every tick towards its target, so the ruler moves as one piece. A running loop picks up
  // new targets by itself.
  const start = useCallback(() => {
    if (frame.current) return
    let last = performance.now()
    const run = (now: number) => {
      const step = 1 - Math.exp(-Math.min(Math.max(now - last, 0) / 1000, 0.05) / smoothing)
      last = now
      let moving = false
      itemRefs.current.forEach((item, index) => {
        const target = targets.current[index] ?? 0
        const before = current.current[index] ?? 0
        const next = Math.abs(target - before) < 0.002 ? target : before + (target - before) * step
        current.current[index] = next
        item?.style.setProperty('--effect', next.toFixed(3))
        if (next !== target) moving = true
      })
      frame.current = moving ? requestAnimationFrame(run) : 0
    }
    frame.current = requestAnimationFrame(run)
  }, [])

  useEffect(
    () => () => {
      cancelAnimationFrame(frame.current)
      frame.current = 0
    },
    [],
  )

  // The current year is the row just under the sticky headings.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.find((item) => item.isIntersecting)
        if (entry) setActive(entry.target.id)
      },
      { rootMargin: '-124px 0px -80% 0px' },
    )
    items.forEach((item) => {
      const row = document.getElementById(item.id)
      if (row) observer.observe(row)
    })
    return () => observer.disconnect()
  }, [items])

  const onPointerMove = (event: PointerEvent<HTMLUListElement>) => {
    if (event.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const y = event.clientY - event.currentTarget.getBoundingClientRect().top
    targets.current = itemRefs.current.map((item) => {
      if (!item) return 0
      const near = Math.max(0, 1 - Math.abs(y - item.offsetTop - item.offsetHeight / 2) / radius)
      return near * near * (3 - 2 * near)
    })
    start()
  }

  return (
    <nav className="line-sidebar" aria-label={label}>
      <ul
        onPointerMove={onPointerMove}
        onPointerLeave={() => {
          targets.current = []
          start()
        }}
      >
        {items.map((item, index) => (
          <li
            key={item.id}
            ref={(node) => {
              itemRefs.current[index] = node
            }}
          >
            <a href={`#${item.id}`} data-long={item.long} aria-current={active === item.id ? 'true' : undefined}>
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
