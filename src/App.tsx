import { Link, NavLink, Route, Routes } from 'react-router-dom'
import { topics } from './topics'

function Home() {
  return (
    <>
      <h2>React: базові питання з прикладами</h2>
      <p>
        Кожна сторінка — одне питання. Там є коротке пояснення, живий приклад (його код можна розгорнути)
        і вправа. Вправи лежать у файлах <code>src/topics/*/Exercise.tsx</code>: редагуй їх, а сторінка
        оновиться сама.
      </p>
      <ol className="home-list">
        {topics.map((t) => (
          <li key={t.path}>
            <Link to={`/${t.path}`}>{t.title}</Link>
            <div style={{ color: 'var(--muted)' }}>{t.question}</div>
          </li>
        ))}
      </ol>
    </>
  )
}

export default function App() {
  return (
    <div className="layout">
      <aside className="sidebar">
        <h1><Link to="/">⚛️ React-вправи</Link></h1>
        <ol>
          {topics.map((t) => (
            <li key={t.path}>
              <NavLink to={`/${t.path}`}>{t.title}</NavLink>
            </li>
          ))}
        </ol>
      </aside>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          {topics.map(({ path, Page }) => (
            <Route key={path} path={`/${path}`} element={<Page />} />
          ))}
          <Route path="*" element={<p>Сторінку не знайдено. <Link to="/">На головну</Link></p>} />
        </Routes>
      </main>
    </div>
  )
}
