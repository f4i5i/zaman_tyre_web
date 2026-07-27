'use client'

import { useEffect, useState } from 'react'

import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

import { CloseIcon, MenuIcon, PhoneIcon, WhatsAppIcon } from '@/components/icons'
import { OpenNow } from '@/components/OpenNow'
import { ButtonLink } from '@/components/ui/Button'
import { LangToggle, useLang, type DictKey } from '@/lib/i18n'

const nav: { href: string; key: DictKey }[] = [
  { href: '/', key: 'nav.home' },
  { href: '/services', key: 'nav.services' },
  { href: '/products', key: 'nav.products' },
  { href: '/#branches', key: 'nav.branches' },
  { href: '/about', key: 'nav.about' },
  { href: '/contact', key: 'nav.contact' },
]

type Props = {
  phone: string
  telHref: string
  waHref: string
}

const mobileMenu = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05 } },
}

const mobileItem = {
  hidden: { opacity: 0, x: -16 },
  show: { opacity: 1, x: 0, transition: { duration: 0.25, ease: 'easeOut' as const } },
}

export function Header({ phone, telHref, waHref }: Props) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [hovered, setHovered] = useState<string | null>(null)
  const pathname = usePathname()
  const { t } = useLang()

  // Thin scroll-progress line along the header's bottom edge
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 })

  // Close the mobile menu on navigation — state adjustment during render
  // (React's recommended alternative to a setState-in-effect).
  const [prevPathname, setPrevPathname] = useState(pathname)
  if (prevPathname !== pathname) {
    setPrevPathname(pathname)
    setOpen(false)
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  // The sliding pill follows the hovered link, resting on the active page.
  const pillTarget = hovered ?? pathname

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? 'bg-base/85 shadow-[0_8px_30px_rgb(0_0_0/0.35)] backdrop-blur-xl'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:h-20 md:px-6">
        <Link href="/" className="group flex shrink-0 items-center gap-2.5">
          <Image
            src="/logo-96.png"
            alt="Zaman Tyre Traders logo"
            width={40}
            height={40}
            priority
            className="size-10 rounded-xl transition-transform duration-500 group-hover:rotate-[360deg]"
          />
          <span className="font-display text-lg font-bold tracking-wide whitespace-nowrap uppercase lg:hidden xl:inline-block">
            Zaman <span className="text-accent">Tyre</span>
          </span>
        </Link>

        {/* Glass nav island with sliding highlight pill */}
        <nav
          className="border-line/60 bg-white/[0.04] mx-4 hidden items-center rounded-full border p-1.5 backdrop-blur-md lg:flex"
          aria-label="Main"
          onMouseLeave={() => setHovered(null)}
        >
          {nav.map((item) => {
            const active = pillTarget === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                onMouseEnter={() => setHovered(item.href)}
                className={`relative rounded-full px-3 py-2 text-sm whitespace-nowrap transition-colors duration-200 xl:px-4 ${
                  pathname === item.href ? 'text-accent' : 'text-white/75 hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-white/10"
                    transition={{ type: 'spring', bounce: 0.25, duration: 0.5 }}
                  />
                )}
                <span className="relative z-10">{t(item.key)}</span>
              </Link>
            )
          })}
        </nav>

        <div className="hidden shrink-0 items-center gap-2.5 lg:flex">
          {/* Needs a very wide viewport — below 2xl it collides with the nav */}
          <div className="hidden 2xl:block">
            <OpenNow className="text-muted" />
          </div>
          <LangToggle />
          <ButtonLink variant="outline" href={telHref}>
            <PhoneIcon /> <span dir="ltr">{phone}</span>
          </ButtonLink>
          <ButtonLink variant="whatsapp" href={waHref} target="_blank" rel="noopener">
            <WhatsAppIcon /> {t('cta.whatsapp')}
          </ButtonLink>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <LangToggle />
          <button
            type="button"
            className="flex size-11 items-center justify-center"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {/* Scroll progress line */}
      <motion.div
        aria-hidden="true"
        className="bg-accent absolute inset-x-0 bottom-0 h-0.5 origin-left"
        style={{ scaleX: progress }}
      />

      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label="Mobile"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="bg-base/95 border-line h-[calc(100dvh-4rem)] overflow-y-auto border-t backdrop-blur-md lg:hidden"
          >
            <motion.div
              variants={mobileMenu}
              initial="hidden"
              animate="show"
              className="flex flex-col gap-1 px-4 py-6"
            >
              {nav.map((item) => (
                <motion.div key={item.href} variants={mobileItem}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={`font-display flex items-center justify-between rounded-xl px-4 py-3 text-2xl font-bold uppercase transition-colors ${
                      pathname === item.href
                        ? 'bg-white/5 text-accent'
                        : 'hover:bg-white/5 hover:text-accent'
                    }`}
                  >
                    {t(item.key)}
                    <span
                      className={`bg-accent size-1.5 rounded-full transition-opacity ${
                        pathname === item.href ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                  </Link>
                </motion.div>
              ))}
              <motion.div variants={mobileItem} className="mt-6 flex flex-col gap-3">
                <ButtonLink variant="whatsapp" href={waHref} target="_blank" rel="noopener">
                  <WhatsAppIcon /> {t('cta.whatsappUs')}
                </ButtonLink>
                <ButtonLink variant="outline" href={telHref}>
                  <PhoneIcon /> {t('cta.call')} <span dir="ltr">{phone}</span>
                </ButtonLink>
              </motion.div>
            </motion.div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
