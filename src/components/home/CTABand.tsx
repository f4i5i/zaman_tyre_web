import { PhoneIcon, WhatsAppIcon } from '@/components/icons'
import { ButtonLink } from '@/components/ui/Button'

type Props = {
  phone: string
  telHref: string
  waHref: string
  heading?: string
  sub?: string
}

export function CTABand({
  phone,
  telHref,
  waHref,
  heading = 'Need tyres today?',
  sub = "We're open till 9pm — message us your size and drive in.",
}: Props) {
  return (
    <section className="tread-bg border-line relative overflow-hidden border-y">
      <div className="bg-accent/10 pointer-events-none absolute top-1/2 left-1/2 size-96 -translate-x-1/2 -translate-y-1/2 rounded-full blur-[120px]" />
      <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 py-16 text-center md:px-6">
        <h2 className="font-display text-3xl font-bold uppercase md:text-4xl">{heading}</h2>
        <p className="text-muted max-w-md">{sub}</p>
        <div className="flex flex-wrap justify-center gap-3">
          <ButtonLink variant="whatsapp" href={waHref} target="_blank" rel="noopener">
            <WhatsAppIcon /> WhatsApp Us
          </ButtonLink>
          <ButtonLink variant="accent" href={telHref}>
            <PhoneIcon /> Call {phone}
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}
