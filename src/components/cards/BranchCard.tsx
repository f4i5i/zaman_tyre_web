import { ClockIcon, MapPinIcon, PhoneIcon } from '@/components/icons'
import { OpenNow } from '@/components/OpenNow'
import { ButtonLink } from '@/components/ui/Button'
import type { Branch } from '@/payload-types'

type Props = {
  branch: Branch
  phone: string
  telHref: string
  hours: string
}

export function BranchCard({ branch, phone, telHref, hours }: Props) {
  return (
    <div className="border-line bg-base-2 overflow-hidden rounded-2xl border">
      {branch.mapEmbedUrl ? (
        <iframe
          src={branch.mapEmbedUrl}
          title={`Map — Zaman Tyre Trader ${branch.name}`}
          className="h-44 w-full grayscale"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      ) : (
        <div className="tread-bg bg-base-3 flex h-44 w-full items-center justify-center">
          <MapPinIcon className="text-accent size-10" />
        </div>
      )}
      <div className="p-6">
        <h3 className="font-display text-xl font-bold">{branch.name}</h3>
        <p className="text-muted mt-2 flex items-start gap-2 text-sm">
          <MapPinIcon className="text-accent mt-0.5 size-4 shrink-0" /> {branch.address}
        </p>
        <p className="text-muted mt-1.5 flex items-center gap-2 text-sm">
          <ClockIcon className="text-accent size-4 shrink-0" /> {hours}
        </p>
        <OpenNow className="mt-2" />
        <div className="mt-5 flex flex-wrap gap-3">
          {branch.directionsUrl && (
            <ButtonLink variant="accent" href={branch.directionsUrl} target="_blank" rel="noopener">
              Get Directions
            </ButtonLink>
          )}
          <ButtonLink variant="outline" href={telHref}>
            <PhoneIcon /> <span dir="ltr">{phone}</span>
          </ButtonLink>
        </div>
      </div>
    </div>
  )
}
