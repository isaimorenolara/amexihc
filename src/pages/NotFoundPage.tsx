import { Heading } from '@astryxdesign/core/Heading'
import { Text } from '@astryxdesign/core/Text'
import { Frame } from '../components/layout/Frame'
import { More } from '../components/ui/More'

export function NotFoundPage({ path }: { path: string }) {
  return (
    <Frame path={path}>
      <section className="banda entrada perdida">
        <Heading level={1} type="display-1">
          Esta página no existe
        </Heading>
        <Text as="p">La dirección no corresponde a una sección de AMexIHC.</Text>
        <More href="/">Volver al inicio</More>
      </section>
    </Frame>
  )
}
