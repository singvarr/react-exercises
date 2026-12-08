import { Demo } from '../../components/Demo'
import { Exercise } from '../../components/Exercise'
import { ContextDemo } from './Demos'
import source from './Demos.tsx?raw'
import MyExercise from './Exercise'

export default function Page() {
  return (
    <>
      <h2>Context</h2>
      <p>
        <b>Context</b> дозволяє передати значення глибоко вниз по дереву компонентів, не прокидаючи його
        через props кожного проміжного рівня (так зване <i>prop drilling</i>).
      </p>
      <ol>
        <li><code>createContext(default)</code> — створюємо «канал».</li>
        <li><code>&lt;MyContext.Provider value=&#123;...&#125;&gt;</code> — кладемо значення для всього піддерева.</li>
        <li><code>useContext(MyContext)</code> — будь-який нащадок читає найближче значення зверху.</li>
      </ol>
      <p>
        Типові застосування: тема, мова, поточний користувач, налаштування. Часто Provider сам тримає
        <code>useState</code>, а в контекст кладе і значення, і функцію для його зміни.
      </p>
      <Demo title="Тема через Context" source={source}>
        <ContextDemo />
      </Demo>
      <div className="note">
        Коли змінюється <code>value</code> провайдера, ре-рендеряться <b>всі</b> компоненти, які викликають
        <code>useContext</code> цього контексту. Компоненти між ними (як <code>Toolbar</code>) — ні, якщо їх
        не зачепило щось інше.
      </div>

      <Exercise
        file="src/topics/03-context/Exercise.tsx"
        solution={<p>Шаблон той самий, що в прикладі з темою: <code>createContext</code> → Provider з <code>useState</code> → хук <code>useLanguage</code> → у компонентах <code>dict[lang].title</code>.</p>}
      >
        <MyExercise />
      </Exercise>
    </>
  )
}
