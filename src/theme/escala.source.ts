import { defineTheme } from '@astryxdesign/core/theme'
import { neutralTheme } from '@astryxdesign/theme-neutral'

/** San Francisco on Apple devices, which ships with them; Inter, the closest open font, everywhere else. */
const sans = '-apple-system, BlinkMacSystemFont, Inter, "Inter fallback", Arial, sans-serif'

/** One colour per lane of the scale, the same in both themes. */
const laneColors = {
  '--congreso': '#10465c',
  '--sobre-congreso': '#ffffff',
  '--revista': '#8ec8d6',
  '--sobre-revista': '#1d1d1f',
}

const type = {
  '--font-family-body': sans,
  '--font-family-heading': sans,
  '--text-body-size': '1.0625rem',
  '--text-body-leading': '1.47',
  '--text-heading-2-size': 'clamp(1.625rem, 3vw, 2.5rem)',
  '--text-heading-2-weight': '700',
  '--text-heading-2-leading': '1.08',
  '--text-display-1-size': 'clamp(2.125rem, 5.4vw, 5rem)',
  '--text-display-1-weight': '700',
  '--text-display-1-leading': '1.04',
}

/** «Veinte años a escala»: the site's palette with one sans serif, whose weight tells years with a congress apart. */
export const escala = defineTheme({
  name: 'escala',
  extends: neutralTheme,
  tokens: {
    '--color-background-body': ['#ffffff', '#000000'],
    '--color-background-surface': ['#ffffff', '#000000'],
    '--color-background-muted': ['#f5f5f7', '#1c1c1e'],
    '--color-border': ['#c6c6c8', '#48484a'],
    '--color-text-primary': ['#1d1d1f', '#f5f5f7'],
    '--color-text-secondary': ['#6e6e73', '#a1a1a6'],
    '--color-accent': ['#10465c', '#8ec8d6'],
    ...laneColors,
    ...type,
  },
  // The base theme swaps its own type scale in on touch screens; ours stays the same everywhere.
  adaptations: { rules: [{ when: { pointer: 'coarse', width: { below: 'lg' } }, value: { tokens: type } }] },
})
