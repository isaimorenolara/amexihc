import { Fragment } from 'react'
import { Heading } from '@astryxdesign/core/Heading'
import { Text } from '@astryxdesign/core/Text'
import { Frame } from '../components/layout/Frame'
import { LatestArticles } from '../components/journal/LatestArticles'
import { More } from '../components/ui/More'
import { YearScale } from '../components/timeline/YearScale'
import { currentBoard, journalIssue } from '../content/site'

export function HomePage({ path }: { path: string }) {
  return (
    <Frame path={path}>
      <section className="banda portada">
        <Heading level={1} type="display-1" color="inherit">
          Veinte años de interacción <span className="junto">humano-computadora</span> en México
        </Heading>
        <Text as="p" color="inherit">
          AMexIHC, la Asociación Mexicana de Interacción Humano-Computadora, promueve la investigación, la
          formación y el desarrollo de tecnologías centradas en las personas.
        </Text>
        <YearScale />
      </section>

      <section className="banda numero" aria-labelledby="numero-titulo">
        <header>
          <Heading level={2} id="numero-titulo">
            Lo último de la revista
          </Heading>
          <Text as="p">
            {journalIssue.label}, {journalIssue.published}
          </Text>
          <More href="/revista-aihc">Ver la revista</More>
        </header>
        <LatestArticles />
      </section>

      <section className="banda dirigen" aria-labelledby="mesa-titulo">
        <Heading level={2} id="mesa-titulo" color="inherit">
          Quiénes dirigen AMexIHC hoy
        </Heading>
        <dl>
          {currentBoard.members.map((member) => (
            <Fragment key={member.role}>
              <dt>{member.role}</dt>
              <dd>{member.name}</dd>
            </Fragment>
          ))}
        </dl>
        <footer>
          <Text as="p" color="inherit">
            A través de CHI-Mexico, capítulo de ACM SIGCHI, conectan a la comunidad nacional con la red
            internacional de la disciplina.
          </Text>
          <More href="/mesa-directiva">Ver el consejo directivo</More>
        </footer>
      </section>
    </Frame>
  )
}
