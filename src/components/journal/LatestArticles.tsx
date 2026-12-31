import { Text } from '@astryxdesign/core/Text'
import { journalIssue } from '../../content/site'

export function LatestArticles() {
  return (
    <ul className="articulos">
      {journalIssue.articles.map((article) => (
        <li key={article.href}>
          <a href={article.href} target="_blank" rel="noreferrer">
            <span lang="en">{article.title}</span>
            <span className="solo-lector">, se abre en otra pestaña</span>
          </a>
          <Text as="p" color="secondary">
            {article.authors}
          </Text>
        </li>
      ))}
    </ul>
  )
}
