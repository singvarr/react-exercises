import { useState } from 'react'

// Дочірній компонент: отримує props (тільки читає їх) і має свій власний state
function Greeting({ name, onRename }: { name: string; onRename: (n: string) => void }) {
  const [likes, setLikes] = useState(0) // локальний state — належить лише Greeting

  // name = 'інше'  ← так НЕ можна: props доступні тільки для читання

  return (
    <div className="box">
      <p>Привіт, <b>{name}</b> (це prop)</p>
      <button onClick={() => setLikes(likes + 1)}>👍 {likes} (це state дитини)</button>
      <button onClick={() => onRename('Оксана')}>Попросити батька змінити ім'я</button>
    </div>
  )
}

// Батьківський компонент: володіє state і передає його вниз як props
export function Parent() {
  const [name, setName] = useState('Євген')

  return (
    <div>
      <div className="row">
        Батько: <input value={name} onChange={(e) => setName(e.target.value)} />
      </div>
      <Greeting name={name} onRename={setName} />
      <Greeting name={name.toUpperCase()} onRename={setName} />
    </div>
  )
}
