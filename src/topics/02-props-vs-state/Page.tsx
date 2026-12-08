import { Demo } from '../../components/Demo'
import { Exercise } from '../../components/Exercise'
import { Parent } from './Demos'
import source from './Demos.tsx?raw'
import MyExercise from './Exercise'

export default function Page() {
  return (
    <>
      <h2>Props vs State</h2>
      <table cellPadding={8} style={{ borderCollapse: 'collapse', background: '#fff' }} border={1}>
        <thead>
          <tr><th></th><th>Props</th><th>State</th></tr>
        </thead>
        <tbody>
          <tr><td>Звідки беруться</td><td>Передає батьківський компонент</td><td>Створює сам компонент (<code>useState</code>)</td></tr>
          <tr><td>Хто може змінити</td><td>Лише батько (дитина тільки читає)</td><td>Лише сам компонент через setter</td></tr>
          <tr><td>Аналогія</td><td>Аргументи функції</td><td>Пам'ять компонента між рендерами</td></tr>
          <tr><td>Зміна викликає ре-рендер?</td><td>Так, бо батько перерендерився</td><td>Так</td></tr>
        </tbody>
      </table>
      <p>
        Головна ідея: дані течуть <b>згори вниз</b>. Якщо дитині треба змінити щось у батька, батько передає їй
        функцію-колбек як prop (<code>onRename</code> нижче). State одного компонента часто стає props для його дітей.
      </p>
      <Demo title="Батько зі state, діти з props і власним state" source={source}>
        <Parent />
      </Demo>
      <div className="note">
        Зверни увагу: лайки в кожної картки свої (локальний state), а ім'я спільне — бо воно живе в батьку.
      </div>

      <Exercise
        file="src/topics/02-props-vs-state/Exercise.tsx"
        solution={<p>У батьку: <code>const [celsius, setCelsius] = useState('')</code>. Для °F передавай <code>value=&#123;toF(celsius)&#125;</code> і <code>onChange=&#123;(f) =&gt; setCelsius(toC(f))&#125;</code>.</p>}
      >
        <MyExercise />
      </Exercise>
    </>
  )
}
