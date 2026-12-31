import type { Ref } from 'react'
import { nav } from '../../content/site'
import { ariaCurrent, toHref } from '../../lib/url'
import { Icon } from '../ui/Icon'
import { ThemeButton } from './ThemeButton'

type HeaderProps = { path: string; open: boolean; onToggle: () => void; menuButton: Ref<HTMLButtonElement> }

/** `open` is the state of the phone menu that the last button controls. */
export function Header({ path, open, onToggle, menuButton }: HeaderProps) {
  return (
    <header className="cabecera">
      <a className="marca-logo" href={toHref('/')} aria-label="AMexIHC, inicio" />
      <nav aria-label="Principal">
        {nav.map((item) => (
          <a
            key={item.href}
            href={toHref(item.href)}
            aria-current={ariaCurrent(path, item.href)}
          >
            {item.label}
          </a>
        ))}
      </nav>
      <span className="cabecera-botones">
        <ThemeButton />
        <button
          type="button"
          ref={menuButton}
          className="boton-menu t-press t-press--icon"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={open}
          aria-controls="menu"
          onClick={onToggle}
        >
          <span className="t-icon-swap" data-state={open ? 'b' : 'a'}>
            <span className="t-icon" data-icon="a">
              <Icon name="menu" size={21.6} stroke={2} />
            </span>
            <span className="t-icon" data-icon="b">
              <Icon name="cerrar" size={21.6} stroke={2} />
            </span>
          </span>
        </button>
      </span>
    </header>
  )
}
