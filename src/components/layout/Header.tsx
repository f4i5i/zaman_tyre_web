'use client'

import { useEffect, useState } from 'react'

import { AnimatePresence, motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

import { CloseIcon, MenuIcon, PhoneIcon, WhatsAppIcon } from '@/components/icons'
import { ButtonLink } from '@/components/ui/Button'

const nav = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/products', label: 'Products' },
  { href: '/#branches', label: 'Branches' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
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
          <span className="font-display text-lg font-bold tracking-wide uppercase">
            Zaman <span className="text-accent">Tyre</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm transition-colors hover:text-accent ${
                pathname === item.href ? 'text-accent' : 'text-white/80'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <ButtonLink variant="outline" href={telHref}>
            <PhoneIcon /> {phone}
          </ButtonLink>
          <ButtonLink variant="whatsapp" href={waHref} target="_blank" rel="noopener">
            <WhatsAppIcon /> WhatsApp
          </ButtonLink>
        </div>

        <button
          type="button"
          className="flex size-11 items-center justify-center lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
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
                  {item.label}
                </Link>
              ))}
              <div className="mt-6 flex flex-col gap-3">
                <ButtonLink variant="whatsapp" href={waHref} target="_blank" rel="noopener">
                  <WhatsAppIcon /> WhatsApp Us
                </ButtonLink>
                <ButtonLink variant="outline" href={telHref}>
                  <PhoneIcon /> Call {phone}
                </ButtonLink>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
