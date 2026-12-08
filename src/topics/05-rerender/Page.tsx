import { Demo } from '../../components/Demo'
import { Exercise } from '../../components/Exercise'
import { NotARerender, RerenderDemo } from './Demos'
import source from './Demos.tsx?raw'
import MyExercise from './Exercise'

export default function Page() {
  return (
    <>
      <h2>Що викликає ре-рендер</h2>
      <p>Компонент рендериться повторно в трьох випадках:</p>
      <ol>
        <li><b>Змінився його state</b> (викликали setter з новим значенням).</li>
        <li><b>Відрендерився батько</b>. Увага: за замовчуванням дитина рендериться разом з батьком,
          <i>навіть якщо її props не змінилися</i>. Тут допомагає <code>React.memo</code>.</li>
        <li><b>Змінилося значення контексту</b>, який компонент читає через <code>useContext</code>.</li>
      </ol>
      <p>
        <b>Не</b> викликають ре-рендер: зміна звичайної змінної, зміна <code>ref.current</code>,
        а також <code>setState</code> з тим самим значенням (React порівнює через <code>Object.is</code> і
        пропускає оновлення; у рідкісних випадках він ще раз викликає сам компонент, але дітей уже не чіпає).
      </p>
      <div className="note">
        «Ре-рендер» — це повторний виклик функції компонента. Це ще не означає зміну DOM: React порівнює
        результат з попереднім і оновлює лише те, що реально змінилося.
      </div>
      <Demo title="Лічильники рендерів" source={source}>
        <RerenderDemo />
      </Demo>
      <Demo title="Звичайна змінна не викликає рендер">
        <NotARerender />
      </Demo>
      <p>
        Спробуй: «Змінити state батька» → рендеряться Parent і Child, але не MemoChild.
        «Змінити prop label» → рендеряться всі троє.
      </p>

      <Exercise file="src/topics/05-rerender/Exercise.tsx">
        <MyExercise />
      </Exercise>
    </>
  )
}
