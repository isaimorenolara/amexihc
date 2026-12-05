import { Stack } from '@astryxdesign/core/Stack'
import { journalPartners } from '../../content/site'

function PartnerGroup({ hidden = false }: { hidden?: boolean }) {
  return (
    <Stack
      className="partner-group"
      direction="horizontal"
      aria-hidden={hidden || undefined}
      {...(hidden ? { inert: true } : {})}
    >
      {journalPartners.map((partner) => (
        <a key={partner.name} className="partner-logo" href={partner.href} target="_blank" rel="noreferrer">
          <img src={partner.src} alt={hidden ? '' : partner.name} width={partner.width} height={partner.height} />
        </a>
      ))}
    </Stack>
  )
}

export function PartnerLogos() {
  return (
    <Stack className="partner-marquee">
      <Stack className="partner-track" direction="horizontal">
        <PartnerGroup />
        <PartnerGroup hidden />
      </Stack>
    </Stack>
  )
}
