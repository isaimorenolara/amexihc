import { Heading } from '@astryxdesign/core/Heading'
import { Text } from '@astryxdesign/core/Text'
import { Frame } from '../components/layout/Frame'
import { LatestArticles } from '../components/journal/LatestArticles'
import { LogoLoop } from '../components/ui/LogoLoop'
import { More } from '../components/ui/More'
import { VolumeShelf } from '../components/journal/VolumeShelf'
import { journalIssue, journalPartners } from '../content/site'

export function JournalPage({ path }: { path: string }) {
  return (
    <Frame path={path}>
      <section className="banda entrada entrada--revista">
        <Heading level={1} type="display-1" color="inherit">
          Revista AIHC
        </Heading>
        <Text as="p" color="inherit">
          Avances en Interacción Humano-Computadora. Revista científica mexicana de acceso abierto, con revisión
          por pares, desde 2016. ISSN <span className="junto">2594-2352</span>.
        </Text>
        <VolumeShelf />
      </section>

      <section className="banda vigente" aria-labelledby="vigente-titulo">
        <Heading level={2} id="vigente-titulo">
          {journalIssue.label}
        </Heading>
        <Text as="p" color="secondary">
          Publicado el {journalIssue.published}
        </Text>
        <LatestArticles />
        <More href={journalIssue.href}>Abrir el número completo</More>
      </section>

      <section className="banda publica" aria-labelledby="publica-titulo">
        <Heading level={2} id="publica-titulo">
          Qué publica
        </Heading>
        <Text as="p" className="declaracion">
          Artículos de investigación, revisiones, reportes técnicos y números especiales de MexIHC.
        </Text>
        <Text as="p">
          Trata de diseño centrado en el usuario, usabilidad, accesibilidad, tecnologías emergentes, realidad
          aumentada y virtual, inteligencia artificial en interfaces, educación, salud y estudios sociales de la
          tecnología.
        </Text>
        <Text as="p">Desde 2026, cada artículo sale en cuanto termina el proceso editorial.</Text>
      </section>

      <section className="banda respaldo" aria-labelledby="edita-titulo">
        <Heading level={2} id="edita-titulo" color="inherit">
          Quién la edita
        </Heading>
        <dl>
          <dt>Dr. Luis Adrián Castro Quiroa</dt>
          <dd>
            <strong>Editor en jefe</strong>
            Instituto Tecnológico de Sonora
          </dd>
          <dt>Dr. Pedro C. Santana Mancilla</dt>
          <dd>
            <strong>Editor asociado</strong>
            Universidad de Colima
          </dd>
        </dl>
      </section>

      <section className="indizada" aria-labelledby="indices-titulo">
        <Heading level={2} id="indices-titulo">
          Dónde está indizada
        </Heading>
        <LogoLoop label="Índices de la revista" logos={journalPartners} />
      </section>
    </Frame>
  )
}
