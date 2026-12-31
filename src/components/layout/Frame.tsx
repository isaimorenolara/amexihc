import { useCallback, useRef, useState, type ReactNode } from 'react'
import { Theme } from '@astryxdesign/core/theme'
import { useThemeMode } from '../../lib/themeMode'
import { escalaTheme } from '../../theme/escala'
import { Footer } from './Footer'
import { Header } from './Header'
import { Menu } from './Menu'

/** Header, footer and theme of the «Veinte años a escala» direction. */
export function Frame({ path, children }: { path: string; children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const close = useCallback(() => {
    setOpen(false)
    menuButton.current?.focus({ preventScroll: true })
  }, [])

  return (
    <Theme theme={escalaTheme} mode={useThemeMode()}>
      <a className="saltar" href="#contenido">
        Saltar al contenido
      </a>
      <Header path={path} open={open} onToggle={() => setOpen(!open)} menuButton={menuButton} />
      <Menu path={path} open={open} onClose={close} />
      <main id="contenido" tabIndex={-1} inert={open}>
        {children}
      </main>
      <Footer inert={open} />
    </Theme>
  )
}
