import { useState } from 'react'
import { flushSync } from 'react-dom'
import { RenderBadge } from '../../components/RenderBadge'
import { useRenderCount } from '../../hooks/useRenderCount'

export function BatchingDemo() {
  const renders = useRenderCount()
  const [a, setA] = useState(0)
  const [b, setB] = useState(0)
  const [c, setC] = useState(0)

  // Три оновлення в обробнику події → ОДИН рендер
  const inHandler = () => {
    setA((x) => x + 1)
    setB((x) => x + 1)
    setC((x) => x + 1)
  }

  // З React 18 так само батчиться і в setTimeout / promise / fetch
  const inTimeout = () => {
    setTimeout(() => {
      setA((x) => x + 1)
      setB((x) => x + 1)
      setC((x) => x + 1)
    }, 0)
  }

  const inPromise = async () => {
    await Promise.resolve()
    setA((x) => x + 1)
    setB((x) => x + 1)
    setC((x) => x + 1)
  }

  // flushSync примусово застосовує оновлення одразу → ТРИ рендери
  const withFlushSync = () => {
    flushSync(() => setA((x) => x + 1))
    flushSync(() => setB((x) => x + 1))
    flushSync(() => setC((x) => x + 1))
  }

  return (
    <div>
      <p>
        a={a}, b={b}, c={c} <RenderBadge count={renders} />
      </p>
      <button onClick={inHandler}>3 setState в onClick</button>
      <button onClick={inTimeout}>3 setState в setTimeout</button>
      <button onClick={inPromise}>3 setState після await</button>
      <button onClick={withFlushSync}>3 × flushSync</button>
    </div>
  )
}
