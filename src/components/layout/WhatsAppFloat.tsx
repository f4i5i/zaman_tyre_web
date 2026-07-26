import { WhatsAppIcon } from '@/components/icons'

export function WhatsAppFloat({ waHref }: { waHref: string }) {
  return (
    <a
      href={waHref}
      target="_blank"
      rel="noopener"
      aria-label="Chat with us on WhatsApp"
      className="bg-whatsapp fixed right-5 bottom-20 z-40 hidden size-14 items-center justify-center rounded-full text-white shadow-lg transition-transform hover:scale-110 md:bottom-8 md:flex"
    >
      <WhatsAppIcon className="size-7" />
    </a>
  )
}
