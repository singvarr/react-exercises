import { createContext, useContext, useState, type ReactNode } from 'react'
import { RenderBadge } from '../../components/RenderBadge'
import { useRenderCount } from '../../hooks/useRenderCount'

// ── Варіант А: звичайний state + prop drilling ─────────────────────────
export function DrillingApp() {
  const [user, setUser] = useState('Євген')
  return (
    <div className="box">
      <b>App</b> <button onClick={() => setUser(user === 'Євген' ? 'Оксана' : 'Євген')}>Змінити користувача</button>
      <PageA user={user} />
    </div>
  )
}
function PageA({ user }: { user: string }) {
  const renders = useRenderCount()
  // PageA сам user не використовує — лише передає далі
  return <div className="box">Page <RenderBadge count={renders} /><SidebarA user={user} /></div>
}
function SidebarA({ user }: { user: string }) {
  const renders = useRenderCount()
  return <div className="box">Sidebar <RenderBadge count={renders} /><AvatarA user={user} /></div>
}
function AvatarA({ user }: { user: string }) {
  return <div className="box">👤 {user}</div>
}

// ── Варіант Б: Context ─────────────────────────────────────────────────
const UserContext = createContext({ user: '', toggle: () => {} })

function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState('Євген')
  const toggle = () => setUser((u) => (u === 'Євген' ? 'Оксана' : 'Євген'))
  return <UserContext.Provider value={{ user, toggle }}>{children}</UserContext.Provider>
}

export function ContextApp() {
  return (
    <UserProvider>
      <div className="box">
        <b>App</b> <ToggleButton />
        <PageB />
      </div>
    </UserProvider>
  )
}
function ToggleButton() {
  const { toggle } = useContext(UserContext)
  return <button onClick={toggle}>Змінити користувача</button>
}
function PageB() {
  const renders = useRenderCount()
  return <div className="box">Page <RenderBadge count={renders} /><SidebarB /></div>
}
function SidebarB() {
  const renders = useRenderCount()
  return <div className="box">Sidebar <RenderBadge count={renders} /><AvatarB /></div>
}
function AvatarB() {
  const { user } = useContext(UserContext)
  return <div className="box">👤 {user}</div>
}
