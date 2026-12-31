import type { ReactNode } from 'react'
import { toHref } from '../../lib/url'
import { Icon } from './Icon'

/** The link that leads somewhere: transitions.dev «Learn more hover». Outside links open in a new tab. */
export function More({ href, children }: { href: string; children: ReactNode }) {
  const outside = href.startsWith('http')
  return (
    <a
      className="mas t-learn"
      href={outside || href.startsWith('#') ? href : toHref(href)}
      {...(outside ? { target: '_blank', rel: 'noreferrer' } : null)}
    >
      <span>{children}</span>
      {outside ? <span className="solo-lector">, se abre en otra pestaña</span> : null}
      <span className="t-learn-chevron" aria-hidden="true">
        {outside ? (
          <Icon name="afuera" size={20} />
        ) : (
          <svg viewBox="0 0 16 16" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.75">
            <path className="t-learn-arm t-learn-arm-top" d="M6 4L10 8" />
            <path className="t-learn-arm t-learn-arm-bot" d="M10 8L6 12" />
          </svg>
        )}
      </span>
    </a>
  )
}
