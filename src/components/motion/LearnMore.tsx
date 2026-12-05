export function LearnMore({ href, children }: { href: string; children: string }) {
  return (
    <a
      className="t-learn"
      href={href}
      {...(href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
      onClick={(event) => {
        if (!href.startsWith('#') || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
        const target = document.querySelector(href)
        if (!(target instanceof HTMLElement)) return
        event.preventDefault()
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
        history.pushState(null, '', href)
      }}
    >
      {children}
      <span className="t-learn-chevron">
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path className="t-learn-arm t-learn-arm-top" d="M6 4L10 8" />
          <path className="t-learn-arm t-learn-arm-bot" d="M10 8L6 12" />
        </svg>
      </span>
    </a>
  )
}
