import type { ReactNode } from 'react'
import './Demo.scss'

type DemoProps = { title: string; source?: string; children: ReactNode }

/** Живий приклад + його вихідний код під спойлером. */
export function Demo({ title, source, children }: DemoProps) {
  return (
    <div className="demo">
      <div className="demo__label">{title}</div>
      {children}
      {source && (
        <details>
          <summary>Показати код</summary>
          <pre><code>{source.trim()}</code></pre>
        </details>
      )}
    </div>
  )
}
