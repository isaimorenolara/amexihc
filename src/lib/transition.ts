type Kind = 'adelante' | 'atras' | 'tema'

let last: ViewTransition | undefined

/** Changes the page inside a view transition. `kind` picks its look in src/styles/view-transitions.css. */
export async function withTransition(kind: Kind, change: () => void | Promise<void>) {
  if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    await change()
    return
  }
  document.documentElement.dataset.cambio = kind
  const transition = document.startViewTransition(change)
  last = transition
  // A newer transition may skip this one; the change itself still happens.
  transition.ready.catch(() => {})
  void transition.finished.finally(() => {
    if (last === transition) delete document.documentElement.dataset.cambio
  })
  await transition.updateCallbackDone
}
