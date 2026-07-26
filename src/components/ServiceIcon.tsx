// Icon per service `icon` select value in the CMS.
type Props = { icon: string; className?: string }

export function ServiceIcon({ icon, className = 'size-8' }: Props) {
  const common = {
    className,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  }

  switch (icon) {
    case 'tyre':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="4" />
          <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.2 2.2M16.2 16.2l2.2 2.2M18.4 5.6l-2.2 2.2M7.8 16.2l-2.2 2.2" />
        </svg>
      )
    case 'balance':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v10M8 9.5v5M16 9.5v5" />
        </svg>
      )
    case 'alignment':
      return (
        <svg {...common}>
          <path d="M6 4v16M18 4v16" />
          <path d="M6 8h12M6 16h12" strokeDasharray="2 3" />
          <path d="M12 6v12" />
        </svg>
      )
    case 'nitrogen':
      return (
        <svg {...common}>
          <path d="M12 3c3 4 6 7.1 6 10.5a6 6 0 0 1-12 0C6 10.1 9 7 12 3Z" />
          <path d="M9.5 14a2.5 2.5 0 0 0 2.5 2.5" />
        </svg>
      )
    case 'oil':
      return (
        <svg {...common}>
          <path d="M5 8h10l4 4v6a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V8Z" />
          <path d="M8 8V5h4v3" />
          <circle cx="12" cy="14" r="2" />
        </svg>
      )
    case 'rim':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="2.5" />
          <path d="M12 9.5V3.5M14.2 13.2l4.9 3.5M9.8 13.2l-4.9 3.5" />
        </svg>
      )
    default:
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
        </svg>
      )
  }
}
