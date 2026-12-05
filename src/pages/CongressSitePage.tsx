import { Heading } from '@astryxdesign/core/Heading'
import { Section } from '@astryxdesign/core/Section'
import { Stack } from '@astryxdesign/core/Stack'
import { Text } from '@astryxdesign/core/Text'
import { mexihcEditions, mexihc2026 } from '../content/site'
import { siteOrigin } from '../lib/url'
import { LearnMore } from '../components/motion/LearnMore'
import { Reveal } from '../components/motion/Reveal'

const audience = [
  { title: 'Investigadores', detail: 'Comunidades académicas de IHC.' },
  { title: 'Profesores y estudiantes', detail: 'De posgrado.' },
  { title: 'Estudiantes de licenciatura', detail: 'Quienes se inician en IHC.' },
  { title: 'Profesionales', detail: 'Diseño de interacción y usabilidad.' },
]

const facts = [
  { label: 'Desde', value: '2006' },
  {
    label: 'Enfoque',
    value: 'IA en IHC, interfaces inteligentes, accesibilidad, ética y cognición',
  },
  { label: 'Comunidad', value: 'IHC en México y más allá' },
]

export function CongressSitePage() {
  return (
    <>
      <Section className="congress-cover" paddingBlock={8} paddingInline={4}>
        <Stack className="measure" direction="vertical" gap={5}>
          <Reveal>
            <Text className="t-stagger-line t-stagger-line--1" as="p">
              XI edición
            </Text>
            <Heading className="t-stagger-line t-stagger-line--2" level={1} type="display-1">
              2026
            </Heading>
            <Text className="t-stagger-line t-stagger-line--3" as="p">
              La undécima edición ya concluyó.
            </Text>
          </Reveal>
          <Stack direction="horizontal" gap={5} wrap="wrap">
            <LearnMore href={mexihc2026}>Ver el sitio de 2026</LearnMore>
            <LearnMore href="#archivo">Ver ediciones anteriores</LearnMore>
          </Stack>
        </Stack>
      </Section>

      <Section paddingBlock={8} paddingInline={4}>
        <Stack className="measure" direction="vertical" gap={5}>
          <Heading level={2} type="display-2">
            El congreso de interacción humano-computadora en México.
          </Heading>
          <Text as="p">
            Reúne a investigadores, docentes, estudiantes y profesionales de la industria para
            compartir resultados científicos, perspectivas de diseño e innovación aplicada.
          </Text>
          <Stack className="organizer" direction="vertical" gap={1}>
            <Text color="secondary" size="sm">
              Lo organiza
            </Text>
            <LearnMore href={siteOrigin}>
              Asociación Mexicana de Interacción Humano-Computadora
            </LearnMore>
          </Stack>
        </Stack>
      </Section>

      <Section variant="muted" paddingBlock={8} paddingInline={4}>
        <Stack className="measure" direction="horizontal" gap={8} wrap="wrap">
          {facts.map((fact) => (
            <Stack key={fact.label} direction="vertical" gap={1}>
              <Text color="secondary" size="sm">
                {fact.label}
              </Text>
              <Text weight="semibold">{fact.value}</Text>
            </Stack>
          ))}
        </Stack>
      </Section>

      <Section paddingBlock={8} paddingInline={4}>
        <Stack className="measure" direction="vertical" gap={5}>
          <Heading level={2}>MexIHC 2026</Heading>
          <Text as="p">
            La undécima edición ya concluyó. Cerró veinte años de la Conferencia Internacional
            Mexicana de Interacción Humano-Computadora.
          </Text>
          <Text as="p">
            En estas dos décadas, MexIHC impulsó el intercambio de resultados científicos, su
            aplicación en la industria y su efecto en la evaluación, el diseño de interfaces, la
            educación, los videojuegos, las aplicaciones móviles e interactivas y áreas afines.
          </Text>
          <LearnMore href={mexihc2026}>Ver el sitio de la edición</LearnMore>
        </Stack>
      </Section>

      <Section id="acerca" paddingBlock={8} paddingInline={4}>
        <Stack className="measure" direction="vertical" gap={5}>
          <Heading level={2}>Acerca de MexIHC</Heading>
          <Text as="p">
            La Conferencia Internacional Mexicana de Interacción Humano-Computadora es un punto de
            encuentro para el conocimiento científico, la experiencia educativa, los métodos de
            diseño y la innovación aplicada en IHC y áreas afines.
          </Text>
          <Text as="p">
            Ha sostenido el diálogo entre academia, industria y sociedad en temas como inteligencia
            artificial en IHC, evaluación, diseño de interfaces, tecnologías de interacción,
            educación, aplicaciones móviles e interactivas, e investigación interdisciplinaria.
          </Text>
        </Stack>
      </Section>

      <Section paddingBlock={8} paddingInline={4}>
        <Stack className="measure" direction="vertical" gap={6}>
          <Heading level={2}>Para quién es</Heading>
          <Stack className="audience" direction="horizontal" gap={6} wrap="wrap">
            {audience.map((item) => (
              <Stack key={item.title} className="audience-item" direction="vertical" gap={2}>
                <Text weight="semibold">{item.title}</Text>
                <Text color="secondary">{item.detail}</Text>
              </Stack>
            ))}
          </Stack>
        </Stack>
      </Section>

      <Section id="archivo" variant="muted" paddingBlock={8} paddingInline={4}>
        <Stack className="measure" direction="vertical" gap={5}>
          <Heading level={2}>Ediciones anteriores</Heading>
          <Text color="secondary" as="p">
            Archivo de las ediciones de MexIHC.
          </Text>
          <Stack as="ul" className="plain-list" direction="vertical">
            {mexihcEditions.map((edition) => (
              <Stack as="li" key={edition.year + edition.title}>
                {edition.links ? (
                  <Stack className="edition-row" direction="horizontal" gap={5} vAlign="center" wrap="wrap">
                    <Text className="edition-year" size="3xl" weight="semibold">
                      {edition.year}
                    </Text>
                    <Text weight="semibold">{edition.title}</Text>
                    <Stack className="edition-langs" direction="horizontal" gap={3} wrap="wrap">
                      {edition.links.map((link) => (
                        <a key={link.href} className="edition-lang" href={link.href} target="_blank" rel="noreferrer">
                          {link.label}
                          <svg viewBox="0 0 16 16" aria-hidden="true">
                            <path d="M5 11L11 5" />
                            <path d="M7 5h4v4" />
                          </svg>
                          <span className="edition-sr">se abre en una pestaña nueva</span>
                        </a>
                      ))}
                    </Stack>
                  </Stack>
                ) : (
                  <a
                    className="edition-row"
                    href={edition.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Text className="edition-year" size="3xl" weight="semibold">
                      {edition.year}
                    </Text>
                    <Stack direction="vertical" gap={1}>
                      <Text weight="semibold">{edition.title}</Text>
                      {edition.note ? (
                        <Text color="secondary" size="sm">
                          {edition.note}
                        </Text>
                      ) : null}
                    </Stack>
                    <svg className="edition-go" viewBox="0 0 16 16" aria-hidden="true">
                      <path d="M5 11L11 5" />
                      <path d="M7 5h4v4" />
                    </svg>
                    <span className="edition-sr">se abre en una pestaña nueva</span>
                  </a>
                )}
              </Stack>
            ))}
          </Stack>
        </Stack>
      </Section>

      <Section paddingBlock={8} paddingInline={4}>
        <Stack className="measure" direction="vertical" gap={5}>
          <Heading level={2}>Enlaces</Heading>
          <Stack direction="horizontal" gap={5} wrap="wrap">
            <LearnMore href={mexihc2026}>MexIHC 2026</LearnMore>
            <LearnMore href={siteOrigin}>AMexIHC</LearnMore>
          </Stack>
          <Text color="secondary" as="p">
            Sitio de la Conferencia Internacional Mexicana de Interacción Humano-Computadora,
            organizada por AMexIHC. © 2006–2026.
          </Text>
        </Stack>
      </Section>
    </>
  )
}
