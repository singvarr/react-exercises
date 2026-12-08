import { Link, Route, Routes } from 'react-router-dom'
import { Home, Sidebar } from './components'
import { topics } from './topics'

export default function App() {
  return (
    <div className="layout">
      <Sidebar />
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
