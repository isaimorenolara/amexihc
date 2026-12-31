import { useTheme } from '@astryxdesign/core/theme'
import { setThemeMode } from '../../lib/themeMode'
import { withTransition } from '../../lib/transition'
import { Icon } from '../ui/Icon'

/** Sun and moon swap with transitions.dev «Icon swap». */
export function ThemeButton() {
  const dark = useTheme().mode === 'dark'
  return (
    <button
      type="button"
      className="tema t-press t-press--icon"
      aria-label={dark ? 'Usar tema claro' : 'Usar tema oscuro'}
      onClick={() => withTransition('tema', () => setThemeMode(dark ? 'light' : 'dark'))}
    >
      <span className="t-icon-swap" data-state={dark ? 'b' : 'a'}>
        <span className="t-icon" data-icon="a">
          <Icon name="luna" />
        </span>
        <span className="t-icon" data-icon="b">
          <Icon name="sol" />
        </span>
      </span>
    </button>
  )
}
