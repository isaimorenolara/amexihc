import { Fragment } from 'react'
import { Heading } from '@astryxdesign/core/Heading'
import { Text } from '@astryxdesign/core/Text'
import { Frame } from '../components/layout/Frame'
import { boards, currentBoard } from '../content/site'

const previous = boards.filter((board) => board !== currentBoard).reverse()

/** Same order of posts as the current board. */
const byRank = (members: (typeof boards)[number]['members']) => {
  const rank = (role: string) => currentBoard.members.findIndex((item) => item.role.slice(0, 5) === role.slice(0, 5))
  return [...members].sort((a, b) => rank(a.role) - rank(b.role))
}

/** People who appear in more than one board, by the part of the name that does not change. */
const returning = ['Castro', 'Santana', 'Rivera Loaiza'].map((surname) => ({
  surname,
  posts: boards.map((board) => ({ board, member: board.members.find((item) => item.name.includes(surname)) })),
}))

export function BoardPage({ path }: { path: string }) {
  return (
    <Frame path={path}>
      <section className="banda entrada consejo">
        <Heading level={1} type="display-1" color="inherit">
          Consejo directivo
        </Heading>
        <ul aria-label="Mesa actual">
          {currentBoard.members.map((member) => (
            <li key={member.role}>
              <span>{member.role}</span>
              <strong>{member.name}</strong>
              {member.org ? <span>{member.org}</span> : null}
            </li>
          ))}
        </ul>
      </section>

      <section className="banda anteriores" aria-labelledby="anteriores-titulo">
        <Heading level={2} id="anteriores-titulo">
          Mesas anteriores
        </Heading>
        {previous.map((board) => (
          <article key={board.id}>
            <Heading level={3}>{board.label}</Heading>
            <Text as="p">{board.summary}</Text>
            <dl>
              {byRank(board.members).map((member) => (
                <Fragment key={member.role}>
                  <dt>{member.role}</dt>
                  <dd>
                    <strong>{member.name}</strong>
                    {member.org ? <span>{member.org}</span> : null}
                  </dd>
                </Fragment>
              ))}
            </dl>
          </article>
        ))}
      </section>

      <section className="banda relevos" aria-labelledby="relevos-titulo">
        <Heading level={2} id="relevos-titulo" color="inherit">
          Tres personas han estado en más de una mesa
        </Heading>
        <ul>
          {returning.map((person) => (
            <li key={person.surname}>
              <strong>{person.posts.findLast((item) => item.member)?.member?.name}</strong>
              <ol>
                {person.posts.map(({ board, member }) => (
                  <li key={board.id} data-vacio={!member}>
                    {member ? (
                      <>
                        <span>{member.role}</span> <span>{board.label}</span>
                      </>
                    ) : null}
                  </li>
                ))}
              </ol>
            </li>
          ))}
        </ul>
      </section>
    </Frame>
  )
}
