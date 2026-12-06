import { useState } from 'react'

// 1. Найпростіший state: лічильник
export function Counter() {
  const [count, setCount] = useState(0) // [поточне значення, функція-оновлювач]

  return (
    <div className="row">
      <button onClick={() => setCount(count - 1)}>−</button>
      <strong>{count}</strong>
      <button onClick={() => setCount(count + 1)}>+</button>
    </div>
  )
}

// 2. Контрольований input: значення живе в state, input лише відображає його
export function ControlledInput() {
  const [name, setName] = useState('')

  return (
    <div>
      <input
        value={name} // React — "джерело правди"
        onChange={(e) => setName(e.target.value)} // кожна зміна йде через state
        placeholder="Твоє ім'я"
      />
      <button onClick={() => setName('')}>Очистити</button>
      <button onClick={() => setName(name.toUpperCase())}>ВЕЛИКИМИ</button>
      <p>Привіт, {name || 'незнайомцю'}! Довжина: {name.length}</p>
    </div>
  )
}

// 3. Що буде, якщо дати value без onChange? Input "замерзне".
export function FrozenInput() {
  const [text] = useState('Спробуй мене змінити')
  return <input value={text} readOnly />
}
