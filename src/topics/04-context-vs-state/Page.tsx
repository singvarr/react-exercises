import { Demo } from '../../components/Demo'
import { Exercise } from '../../components/Exercise'
import { ContextApp, DrillingApp } from './Demos'
import source from './Demos.tsx?raw'
import MyExercise from './Exercise'

export default function Page() {
  return (
    <>
      <h2>Context vs State</h2>
      <p>
        Це не конкуренти: <b>state</b> — це <i>де дані зберігаються</i>, а <b>Context</b> — це <i>як їх доставити</i>
        далеко вниз. Зазвичай контекст і так тримає всередині звичайний <code>useState</code>.
      </p>
      <h3>Коли достатньо state + props</h3>
      <ul>
        <li>Дані потрібні одному компоненту або його найближчим дітям.</li>
        <li>Значення часто змінюється і стосується конкретного місця (текст у полі, відкрите меню).</li>
        <li>Явні props легше читати і тестувати: видно, звідки що прийшло.</li>
      </ul>
      <h3>Коли варто взяти Context</h3>
      <ul>
        <li>Ті самі дані потрібні багатьом компонентам на різних рівнях (тема, мова, користувач, кошик).</li>
        <li>Проміжні компоненти лише «прокидають» props, самі їх не використовуючи.</li>
      </ul>
      <div className="note">
        Мінус контексту: при зміні значення ре-рендеряться всі його споживачі. Тому не кладіть туди дані, що
        змінюються на кожне натискання клавіші, і не зводьте весь стан застосунку в один гігантський контекст.
      </div>

      <p>Порівняй лічильники рендерів у проміжних компонентах після кількох натискань:</p>
      <div className="row" style={{ alignItems: 'flex-start' }}>
        <div style={{ flex: 1 }}>
          <Demo title="А: state + prop drilling">
            <DrillingApp />
          </Demo>
        </div>
        <div style={{ flex: 1 }}>
          <Demo title="Б: Context">
            <ContextApp />
          </Demo>
        </div>
      </div>
      <Demo title="Код обох варіантів" source={source}>
        <p style={{ margin: 0 }}>
          У варіанті Б <code>Page</code> і <code>Sidebar</code> не ре-рендеряться: state живе в
          <code>UserProvider</code>, а дерево передане як <code>children</code>, тому React перерендерює лише
          споживачів контексту.
        </p>
      </Demo>

      <Exercise file="src/topics/04-context-vs-state/Exercise.tsx">
        <MyExercise />
      </Exercise>
    </>
  )
}
