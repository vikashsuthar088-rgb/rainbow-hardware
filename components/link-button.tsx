import type { ReactNode } from 'react'

type LinkButtonProps = {
  href: string
  emoji: string
  title: string
  subtitle?: string
  external?: boolean
  accent: string
}

export function LinkButton({
  href,
  emoji,
  title,
  subtitle,
  external,
  accent,
}: LinkButtonProps) {
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className="clay-button group flex w-full items-center gap-4 rounded-3xl px-5 py-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
    >
      <span
        aria-hidden="true"
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-2xl shadow-inner"
        style={{
          background: accent,
          boxShadow:
            'inset 0 2px 3px oklch(1 0 0 / 0.35), inset 0 -3px 6px oklch(0 0 0 / 0.35)',
        }}
      >
        {emoji}
      </span>
      <span className="flex min-w-0 flex-col">
        <span className="truncate text-base font-semibold text-foreground">
          {title}
        </span>
        {subtitle ? (
          <span className="truncate text-sm text-muted-foreground">
            {subtitle}
          </span>
        ) : null}
      </span>
      <span
        aria-hidden="true"
        className="ml-auto text-muted-foreground transition-transform duration-200 group-hover:translate-x-1"
      >
        →
      </span>
    </a>
  )
}

export function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <p className="px-2 pt-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
      {children}
    </p>
  )
}
