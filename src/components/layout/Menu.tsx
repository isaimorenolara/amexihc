import { useEffect, useEffectEvent, useRef, useState } from 'react'
import { initiativesNav, nav } from '../../content/site'
import { ariaCurrent, toHref } from '../../lib/url'
import { Icon } from '../ui/Icon'

const delay = (index: number) => ({ transitionDelay: `calc(var(--stagger-stagger) * ${index})` })

/** Full-screen menu for phones. Links enter with «Texts reveal», its two levels move with «Page side-by-side». */
export function Menu({ path, open, onClose }: { path: string; open: boolean; onClose: () => void }) {
  const [level, setLevel] = useState<1 | 2>(1)
  const [wasOpen, setWasOpen] = useState(open)
  const down = useRef<HTMLButtonElement>(null)
  const back = useRef<HTMLButtonElement>(null)
  const movesFocus = useRef(false)

  if (wasOpen !== open) {
    setWasOpen(open)
    if (open) setLevel(1)
  }

  const dismiss = useEffectEvent(() => onClose())

  useEffect(() => {
    if (!open) return
    const html = document.documentElement
    const wide = matchMedia('(min-width: 48rem)')
    const onWide = () => dismiss()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') dismiss()
    }
    html.classList.add('menu-abierto')
    wide.addEventListener('change', onWide)
    window.addEventListener('keydown', onKey)
    return () => {
      html.classList.remove('menu-abierto')
      wide.removeEventListener('change', onWide)
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  // The level that opens is inert until React commits, so focus moves after it.
  useEffect(() => {
    if (!movesFocus.current) return
    movesFocus.current = false
    ;(level === 2 ? back : down).current?.focus({ preventScroll: true })
  }, [level])

  const goTo = (next: 1 | 2) => {
    movesFocus.current = true
    setLevel(next)
  }

  return (
    <nav
      id="menu"
      className={open ? 'menu t-stagger is-shown' : 'menu t-stagger'}
      data-open={open}
      aria-label="Menú"
      inert={!open}
    >
      <section className="t-page-slide" data-page={level}>
        <ul className="t-page" data-page-id="1" inert={level !== 1}>
          {nav.map((item, index) => (
            <li key={item.href} className="t-stagger-line" style={delay(index)}>
              {item.href === '/nuestras-iniciativas' ? (
                <button type="button" ref={down} onClick={() => goTo(2)}>
                  {item.label}
                  <Icon name="siguiente" />
                </button>
              ) : (
                <a
                  href={toHref(item.href)}
                  onClick={onClose}
                  aria-current={ariaCurrent(path, item.href)}
                >
                  {item.label}
                </a>
              )}
            </li>
          ))}
        </ul>
        <ul className="t-page" data-page-id="2" inert={level !== 2}>
          <li>
            <button type="button" className="menu-volver" ref={back} onClick={() => goTo(1)}>
              <Icon name="anterior" />
              Volver
            </button>
          </li>
          {initiativesNav.map((item) => (
            <li key={item.href}>
              <a href={toHref(item.href)} onClick={onClose} aria-current={path === item.href ? 'page' : undefined}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </nav>
  )
}
