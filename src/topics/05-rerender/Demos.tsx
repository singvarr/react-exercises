import { memo, useState } from 'react'
import { RenderBadge } from '../../components/RenderBadge'
import { useRenderCount } from '../../hooks/useRenderCount'

// Звичайна дитина: рендериться щоразу, коли рендериться батько
function Child({ label }: { label: string }) {
  const renders = useRenderCount()
  return <div className="box">Child «{label}» <RenderBadge count={renders} /></div>
}

// memo: пропускає ре-рендер, якщо props не змінилися (порівняння через Object.is)
const MemoChild = memo(function MemoChild({ label }: { label: string }) {
  const renders = useRenderCount()
  return <div className="box">MemoChild «{label}» <RenderBadge count={renders} /></div>
})

export function RerenderDemo() {
  const renders = useRenderCount()
  const [count, setCount] = useState(0)
  const [label, setLabel] = useState('A')

  return (
    <div>
      <p>
        Parent <RenderBadge count={renders} /> count = {count}
      </p>
      <button onClick={() => setCount(count + 1)}>Змінити state батька</button>
      <button onClick={() => setCount(count)}>setState з ТИМ САМИМ значенням</button>
      <button onClick={() => setLabel(label === 'A' ? 'B' : 'A')}>Змінити prop label</button>
      <Child label={label} />
      <MemoChild label={label} />
    </div>
  )
}

// Чого НЕ викликає ре-рендер: зміна звичайної змінної або ref
export function NotARerender() {
  const renders = useRenderCount()
  let clicks = 0
  return (
    <div>
      <button
        onClick={() => {
          clicks += 1
          console.log('clicks =', clicks)
        }}
      >
        Змінити звичайну змінну (дивись консоль)
      </button>
      <RenderBadge count={renders} />
    </div>
  )
}
