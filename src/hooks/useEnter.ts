import { useLayoutEffect, useRef } from 'react'

/** Plays the entrance of transitions.dev «Text states swap» on a `.t-text-swap` when `value` changes. */
export function useEnter<T extends HTMLElement>(value: unknown) {
  const ref = useRef<T>(null)
  const shown = useRef(value)
  useLayoutEffect(() => {
    const element = ref.current
    if (!element || shown.current === value) return
    shown.current = value
    element.classList.add('is-enter-start')
    void element.offsetHeight
    element.classList.remove('is-enter-start')
  }, [value])
  return ref
}
