import { Grid } from '@astryxdesign/core/Grid'
import { Heading } from '@astryxdesign/core/Heading'
import { Section } from '@astryxdesign/core/Section'
import { Stack } from '@astryxdesign/core/Stack'
import { Text } from '@astryxdesign/core/Text'
import { Reveal } from '../components/motion/Reveal'

const facts = [
  { label: 'Desde', value: '2016' },
  { label: 'Periodicidad', value: 'Anual' },
  { label: 'ISSN', value: '2594-2352' },
]

const editors = [
  {
    role: 'Editor en jefe',
    name: 'Dr. Luis Adrián Castro Quiroa',
    org: 'Instituto Tecnológico de Sonora',
  },
  {
    role: 'Editor asociado',
    name: 'Dr. Pedro C. Santana Mancilla',
    org: 'Universidad de Colima',
  },
]

export function JournalPage() {
  return (
    <>
      <Section paddingBlock={10} paddingInline={4}>
        <Stack className="hero-copy" direction="vertical" gap={3}>
          <Reveal>
            <Heading className="t-stagger-line t-stagger-line--1" level={1} type="display-2">
              Revista AIHC
            </Heading>
            <Text className="t-stagger-line t-stagger-line--2" color="secondary" size="lg" as="p">
              Avances en Interacción Humano-Computadora. Acceso abierto.
            </Text>
          </Reveal>
        </Stack>
      </Section>

      <Section variant="muted" paddingBlock={6} paddingInline={4}>
        <Grid className="reading" columns={{ minWidth: 140, max: 3 }} gap={5} justify="center">
          {facts.map((fact) => (
            <Stack key={fact.label} direction="vertical" gap={1}>
              <Text color="secondary" size="sm">
                {fact.label}
              </Text>
              <Text weight="semibold">{fact.value}</Text>
            </Stack>
          ))}
        </Grid>
      </Section>

      <Section paddingBlock={8} paddingInline={4}>
        <Stack className="reading" direction="vertical" gap={4}>
          <Text as="p">
            AIHC es una publicación científica mexicana de acceso abierto dedicada a la
            investigación en interacción humano-computadora. Inició en 2016 para visibilizar la
            producción académica de México e Iberoamérica. Se publica en formato digital y ofrece
            todos sus contenidos en acceso abierto.
          </Text>
          <Text as="p">
            La edita AMexIHC. En sus primeros números estuvo ligada a la comunidad de MexIHC y
            publicó memorias arbitradas del congreso. Opera con revisión por pares.
          </Text>
        </Stack>
      </Section>

      <Section variant="muted" paddingBlock={8} paddingInline={4}>
        <Stack className="reading" direction="vertical" gap={5}>
          <Heading level={2}>Dirección editorial</Heading>
          <Stack as="ul" className="plain-list" direction="vertical" gap={5}>
            {editors.map((editor) => (
              <Stack as="li" key={editor.role} direction="vertical" gap={1}>
                <Text weight="semibold">{editor.role}</Text>
                <Text>{editor.name}</Text>
                <Text color="secondary" size="sm">
                  {editor.org}
                </Text>
              </Stack>
            ))}
          </Stack>
        </Stack>
      </Section>

      <Section paddingBlock={8} paddingInline={4}>
        <Stack className="reading" direction="vertical" gap={4}>
          <Heading level={2}>Qué publica</Heading>
          <Text as="p">
            Publica sobre diseño centrado en el usuario, usabilidad, experiencia de usuario,
            accesibilidad, tecnologías emergentes, realidad aumentada y virtual, inteligencia
            artificial aplicada a interfaces, sistemas interactivos en educación y salud, y
            estudios sociales y metodológicos de la relación entre personas y tecnología.
          </Text>
          <Text as="p">
            Incluye artículos de investigación, reportes técnicos, trabajos en progreso y números
            especiales de MexIHC.
          </Text>
        </Stack>
      </Section>
    </>
  )
}
