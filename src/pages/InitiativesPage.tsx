import { Heading } from '@astryxdesign/core/Heading'
import { Text } from '@astryxdesign/core/Text'
import { Frame } from '../components/layout/Frame'
import { More } from '../components/ui/More'
import { YearTable } from '../components/timeline/YearTable'

export function InitiativesPage({ path }: { path: string }) {
  return (
    <Frame path={path}>
      <section className="banda entrada">
        <Heading level={1} type="display-1">
          El congreso abre la conversación y la revista le da permanencia
        </Heading>
        <Text as="p">
          Juntos fortalecen la identidad de la IHC en México y la conectan con la comunidad internacional, en
          coordinación con el capítulo CHI México de ACM SIGCHI.
        </Text>
      </section>

      <section className="iniciativas" aria-label="Iniciativas">
        <article data-carril="congreso">
          <Heading level={2} color="inherit">
            Congreso MexIHC
          </Heading>
          <Text as="p" color="inherit">
            El espacio de discusión y encuentro de la comunidad, cada dos años desde 2006.
          </Text>
          <More href="/mexihc">Conocer el congreso</More>
        </article>
        <article data-carril="revista">
          <Heading level={2} color="inherit">
            Revista AIHC
          </Heading>
          <Text as="p" color="inherit">
            Conserva, ordena y difunde el conocimiento que la comunidad produce, en acceso abierto.
          </Text>
          <More href="/revista-aihc">Conocer la revista</More>
        </article>
      </section>

      <YearTable />
    </Frame>
  )
}
