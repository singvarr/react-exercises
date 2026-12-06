import { useRef, type ReactNode } from 'react'

/** Живий приклад + його вихідний код під спойлером. */
export function Demo({ title, source, children }: { title: string; source?: string; children: ReactNode }) {
  return (
    <div className="demo">
      <div className="demo-label">{title}</div>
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

/** Блок вправи: опис завдання + місце, де рендериться файл, який редагує учень. */
export function Exercise({ file, children, solution }: { file: string; children: ReactNode; solution?: ReactNode }) {
  return (
    <div className="exercise">
      <h3>✍️ Вправа</h3>
      <p>Відкрий файл <code>{file}</code> і виконай завдання. Результат видно нижче одразу після збереження.</p>
      {children}
      {solution && (
        <details>
          <summary>Підказка</summary>
          {solution}
        </details>
      )}
    </div>
  )
}

/**
 * Показує, скільки разів компонент відрендерився.
 * (Мутувати ref під час рендеру — не найкраща практика, але для навчання це найпростіший спосіб.)
 */
export function useRenderCount() {
  const count = useRef(0)
  count.current += 1
  return count.current
}

export function RenderBadge({ count }: { count: number }) {
  return <span className="badge">рендерів: {count}</span>
}
