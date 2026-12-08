import { Link } from 'react-router-dom'
import { topics } from '../../topics'
import './Home.scss'

export function Home() {
  return (
    <>
      <h2>React: базові питання з прикладами</h2>
      <p>
        Кожна сторінка — одне питання. Там є коротке пояснення, живий приклад (його код можна розгорнути)
        і вправа. Вправи лежать у файлах <code>src/topics/*/Exercise.tsx</code>: редагуй їх, а сторінка
        оновиться сама.
      </p>
      <ol className="home__list">
        {topics.map((t) => (
          <li key={t.path}>
            <Link to={`/${t.path}`}>{t.title}</Link>
            <div className="home__question">{t.question}</div>
          </li>
        ))}
      </ol>
    </>
  )
}
