import type { ReactNode } from 'react'

// CSS-only marquee: children are rendered twice and the track translates -50%,
// so the loop is seamless. Pauses on hover; static for reduced-motion users.
export function Marquee({ children }: { children: ReactNode }) {
  return (
    <div className="group overflow-hidden" aria-hidden={false}>
      <div className="animate-marquee flex w-max items-center gap-16 group-hover:[animation-play-state:paused]">
        <div className="flex shrink-0 items-center gap-16">{children}</div>
        <div className="flex shrink-0 items-center gap-16" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  )
}
