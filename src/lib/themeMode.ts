import { useSyncExternalStore } from 'react'
import type { ThemeMode } from '@astryxdesign/core/theme'

const listeners = new Set<() => void>()
let current: ThemeMode | undefined

function read(): ThemeMode {
  try {
    const value = localStorage.getItem('theme')
    if (value === 'light' || value === 'dark') return value
  } catch {
    /* private mode */
  }
  return 'system'
}

function subscribe(onStoreChange: () => void) {
  listeners.add(onStoreChange)
  return () => {
    listeners.delete(onStoreChange)
  }
}

function getThemeMode() {
  current ??= read()
  return current
}

function getServerThemeMode(): ThemeMode {
  return 'system'
}

export function useThemeMode() {
  return useSyncExternalStore(subscribe, getThemeMode, getServerThemeMode)
}

export function setThemeMode(mode: 'light' | 'dark') {
  current = mode
  try {
    localStorage.setItem('theme', mode)
  } catch {
    /* private mode */
  }
  listeners.forEach((listener) => listener())
}
