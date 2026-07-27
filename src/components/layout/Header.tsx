'use client'

import { useEffect, useState } from 'react'

import { AnimatePresence, motion } from 'framer-motion'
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

export function Header({ phone, telHref, waHref }: Props) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const { t } = useLang()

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

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? 'bg-base/90 border-line border-b backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 md:h-20 md:px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <Image
            src="/logo-96.png"
            alt="Zaman Tyre Traders logo"
            width={40}
            height={40}
            priority
            className="size-10 rounded-xl"
          />
          <span className="font-display text-lg font-bold tracking-wide whitespace-nowrap uppercase">
            Zaman <span className="text-accent">Tyre</span>
          </span>
        </Link>

        <nav className="mx-4 hidden items-center gap-5 lg:flex xl:gap-6" aria-label="Main">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm transition-colors hover:text-accent ${
                pathname === item.href ? 'text-accent' : 'text-white/80'
              }`}
            >
              {t(item.key)}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          {/* Needs a wide viewport — below xl it collides with the nav */}
          <div className="hidden xl:block">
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
            <div className="flex flex-col gap-1 px-4 py-6">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="font-display rounded-lg px-3 py-3 text-2xl font-bold uppercase transition-colors hover:text-accent"
                >
                  {t(item.key)}
                </Link>
              ))}
              <div className="mt-6 flex flex-col gap-3">
                <ButtonLink variant="whatsapp" href={waHref} target="_blank" rel="noopener">
                  <WhatsAppIcon /> {t('cta.whatsappUs')}
                </ButtonLink>
                <ButtonLink variant="outline" href={telHref}>
                  <PhoneIcon /> {t('cta.call')} <span dir="ltr">{phone}</span>
                </ButtonLink>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
