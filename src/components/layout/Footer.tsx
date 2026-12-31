import { Heading } from '@astryxdesign/core/Heading'
import { Text } from '@astryxdesign/core/Text'
import { footerPages, footerSites, social } from '../../content/site'
import { toHref } from '../../lib/url'
import { BrandIcon, Icon } from '../ui/Icon'

export function Footer({ inert }: { inert: boolean }) {
  return (
    <footer className="pie" inert={inert}>
      <section className="pie-firma" aria-label="La Asociación">
        <Text as="p">
          <strong>Asociación Mexicana de Interacción Humano-Computadora A.C.</strong>
        </Text>
        <Text as="p" color="secondary">
          Constituida el 17 de diciembre de 2011 en Soledad de Graciano Sánchez, San Luis Potosí.
        </Text>
        <ul className="redes">
          {social.map((item) => (
            <li key={item.href}>
              <a
                className="t-press t-press--icon"
                href={item.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`AMexIHC en ${item.label}, se abre en otra pestaña`}
              >
                <BrandIcon name={item.icon} />
              </a>
            </li>
          ))}
        </ul>
      </section>
      <nav aria-labelledby="pie-paginas">
        <Heading level={2} id="pie-paginas">
          En este sitio
        </Heading>
        <ul>
          {footerPages.map((item) => (
            <li key={item.href}>
              <a href={toHref(item.href)}>{item.label}</a>
            </li>
          ))}
        </ul>
      </nav>
      <nav aria-labelledby="pie-sitios">
        <Heading level={2} id="pie-sitios">
          En otros sitios
        </Heading>
        <ul>
          {footerSites.map((item) => (
            <li key={item.href}>
              <a href={item.href} target="_blank" rel="noreferrer">
                {item.label}
                <span className="solo-lector">, se abre en otra pestaña</span>
                <span className="pie-host">{item.host}</span>
                <Icon name="afuera" size={18} />
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </footer>
  )
}
