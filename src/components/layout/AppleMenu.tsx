import { useEffect, useEffectEvent, useState } from 'react'
import { createPortal } from 'react-dom'
import { LucideChevronLeft } from '../icons/icons'
import { toHref } from '../../lib/url'

const rootItems = [
  { label: 'Acerca de', href: '/' },
  { label: 'Consejo', href: '/mesa-directiva' },
  { label: 'Iniciativas' },
  { label: 'MexIHC', href: '/mexihc' },
  { label: 'Revista', href: '/revista-aihc' },
] as const

const initiativeLinks = [
  { label: 'Nuestras iniciativas', href: '/nuestras-iniciativas' },
  { label: 'Congreso MexIHC', href: '/mexihc' },
  { label: 'Revista AIHC', href: '/revista-aihc' },
] as const

export function AppleMenu({
  open,
  path,
  onClose,
}: {
  open: boolean
  path: string
  onClose: () => void
}) {
  const [page, setPage] = useState<'1' | '2'>('1')
  const [phase, setPhase] = useState<'closed' | 'open' | 'closing'>('closed')
  const visible = phase !== 'closed'
  const onEscape = useEffectEvent(() => {
    onClose()
  })

  useEffect(() => {
    if (!open) {
      setPhase('closed')
      return
    }
    const frame = requestAnimationFrame(() => setPhase('open'))
    return () => cancelAnimationFrame(frame)
  }, [open])

  useEffect(() => {
    if (!visible) return
    const html = document.documentElement
    const body = document.body
    html.classList.add('menu-open')
    body.classList.add('menu-open')
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onEscape()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      html.classList.remove('menu-open')
      body.classList.remove('menu-open')
      window.removeEventListener('keydown', onKey)
    }
  }, [visible])

  return (
    <div
      className="apple-menu"
      data-open={phase === 'open' ? 'true' : undefined}
      data-closing={phase === 'closing' ? 'true' : undefined}
      data-page={page}
      role="dialog"
      aria-modal="true"
      aria-label="Menú"
      inert={phase !== 'open'}
    >
      <div className="apple-menu-backdrop" aria-hidden="true" />
      {visible &&
        page === '2' &&
        createPortal(
          <button type="button" className="apple-icon apple-back" aria-label="Volver" onClick={() => setPage('1')}>
            <LucideChevronLeft />
          </button>,
          document.querySelector('[role="banner"]') ?? document.body,
        )}
      <div className="apple-menu-pages t-page-slide" data-page={page}>
        <section className="t-page apple-menu-list" data-page-id="1">
          {rootItems.map((item, index) =>
            'href' in item ? (
              <a
                key={item.href}
                className="apple-link"
                href={toHref(item.href)}
                style={{ '--mm-delay': `${index * 40}ms` }}
                aria-current={path === item.href || (item.href === '/mexihc' && path.startsWith('/mexihc/')) ? 'page' : undefined}
              >
                {item.label}
              </a>
            ) : (
              <button
                key={item.label}
                type="button"
                className="apple-link"
                style={{ '--mm-delay': `${index * 40}ms` }}
                onClick={() => setPage('2')}
              >
                {item.label}
              </button>
            ),
          )}
        </section>
        <section className="t-page apple-menu-list" data-page-id="2">
          {initiativeLinks.map((item, index) => (
            <a
              key={item.href}
              className="apple-link"
              href={toHref(item.href)}
              style={{ '--mm-delay': `${index * 40}ms` }}
              aria-current={path === item.href || (item.href === '/mexihc' && path.startsWith('/mexihc/')) ? 'page' : undefined}
            >
              {item.label}
            </a>
          ))}
        </section>
      </div>
    </div>
  )
}
