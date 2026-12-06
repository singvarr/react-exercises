import { createContext, useContext, useState, type ReactNode } from 'react'

// 1. Створюємо контекст зі значенням за замовчуванням
type Theme = 'light' | 'dark'
type ThemeContextValue = { theme: Theme; toggle: () => void }
const ThemeContext = createContext<ThemeContextValue | null>(null)

// 2. Provider-компонент тримає state і "транслює" його вниз по дереву
function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>('light')
  const toggle = () => setTheme((t) => (t === 'light' ? 'dark' : 'light'))
  return <ThemeContext.Provider value={{ theme, toggle }}>{children}</ThemeContext.Provider>
}

// 3. Власний хук — зручно і з перевіркою, що ми всередині Provider
function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme треба викликати всередині ThemeProvider')
  return ctx
}

// Глибоко вкладені компоненти читають контекст напряму, без props
function ThemedButton() {
  const { theme, toggle } = useTheme()
  return <button onClick={toggle}>Перемкнути тему (зараз: {theme})</button>
}

function Panel() {
  const { theme } = useTheme()
  const style = theme === 'dark' ? { background: '#222', color: '#eee' } : { background: '#fafafa' }
  return (
    <div className="box" style={style}>
      <p>Панель у темі «{theme}»</p>
      <Toolbar />
    </div>
  )
}

// Toolbar нічого не знає про тему — і не мусить її передавати далі
function Toolbar() {
  return (
    <div className="box">
      Toolbar → <ThemedButton />
    </div>
  )
}

export function ContextDemo() {
  return (
    <ThemeProvider>
      <Panel />
    </ThemeProvider>
  )
}
