import type { ReactNode } from 'react'
import './Exercise.scss'

type ExerciseProps = { file: string; children: ReactNode; solution?: ReactNode }

/** Блок вправи: опис завдання + місце, де рендериться файл, який редагує учень. */
export function Exercise({ file, children, solution }: ExerciseProps) {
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
