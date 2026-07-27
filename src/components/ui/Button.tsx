import type { AnchorHTMLAttributes, ReactNode } from 'react'

type Variant = 'accent' | 'whatsapp' | 'outline' | 'ghost'

const variants: Record<Variant, string> = {
  accent:
    'bg-accent text-base font-bold hover:brightness-110 shadow-glow',
  whatsapp:
    'bg-whatsapp text-white font-bold hover:brightness-110',
  outline:
    'border border-line text-white hover:border-accent hover:text-accent',
  ghost: 'text-white hover:text-accent',
}

type Props = {
  variant?: Variant
  children: ReactNode
} & AnchorHTMLAttributes<HTMLAnchorElement>

// All site CTAs are links (tel:, wa.me, routes) — one anchor-based button.
export function ButtonLink({ variant = 'accent', children, className = '', ...rest }: Props) {
  return (
    <a
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm whitespace-nowrap transition-all duration-200 ${variants[variant]} ${className}`}
      {...rest}
    >
      {children}
    </a>
  )
}
