import { useState } from 'react'

// 1. Функціональне оновлення: коли нове значення залежить від попереднього
export function PlusThree() {
  const [a, setA] = useState(0)
  const [b, setB] = useState(0)

  const wrong = () => {
    // count у цьому рендері = 0, тож це тричі "встанови 1"
    setA(a + 1)
    setA(a + 1)
    setA(a + 1)
  }
  const right = () => {
    // кожен виклик отримує актуальне попереднє значення з черги
    setB((prev) => prev + 1)
    setB((prev) => prev + 1)
    setB((prev) => prev + 1)
  }

  return (
    <div className="row">
      <button onClick={wrong}>❌ +3 через a + 1</button> <b>{a}</b>
      <button onClick={right}>✅ +3 через prev =&gt; prev + 1</button> <b>{b}</b>
    </div>
  )
}

// 2. Не мутуй об'єкти й масиви — створюй нові
type User = { name: string; age: number }

export function ImmutableUpdate() {
  const [user, setUser] = useState<User>({ name: 'Євген', age: 25 })
  const [tags, setTags] = useState<string[]>(['react'])

  const mutateWrong = () => {
    user.age += 1 // ❌ мутація: посилання те саме, React не бачить змін
    setUser(user)
  }
  const updateRight = () => {
    setUser({ ...user, age: user.age + 1 }) // ✅ новий об'єкт
  }

  return (
    <div>
      <p>{user.name}, {user.age} років</p>
      <button onClick={mutateWrong}>❌ user.age += 1</button>
      <button onClick={updateRight}>✅ &#123;...user, age: age + 1&#125;</button>
      <p>Теги: {tags.join(', ')}</p>
      <button onClick={() => setTags([...tags, 'tag' + tags.length])}>✅ додати ([...tags, x])</button>
      <button onClick={() => setTags(tags.filter((_, i) => i !== tags.length - 1))}>✅ прибрати останній (filter)</button>
      <button onClick={() => { tags.push('oops'); setTags(tags) }}>❌ tags.push</button>
    </div>
  )
}

// 3. "Застаріле замикання": setTimeout бачить state з того рендеру, де його створили
export function StaleClosure() {
  const [count, setCount] = useState(0)

  return (
    <div className="row">
      <b>{count}</b>
      <button onClick={() => setCount(count + 1)}>+1 зараз</button>
      <button onClick={() => setTimeout(() => setCount(count + 1), 2000)}>❌ +1 через 2с (count + 1)</button>
      <button onClick={() => setTimeout(() => setCount((c) => c + 1), 2000)}>✅ +1 через 2с (c =&gt; c + 1)</button>
    </div>
  )
}
