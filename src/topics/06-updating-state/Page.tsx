import { Demo } from '../../components/Demo'
import { Exercise } from '../../components/Exercise'
import { ImmutableUpdate, PlusThree, StaleClosure } from './Demos'
import source from './Demos.tsx?raw'
import MyExercise from './Exercise'

export default function Page() {
  return (
    <>
      <h2>Як правильно оновлювати state</h2>
      <h3>1. Якщо нове значення залежить від старого — передавай функцію</h3>
      <p>
        <code>setCount(count + 1)</code> бере <code>count</code> з поточного рендеру. Якщо викликати таке кілька разів
        поспіль, усі виклики бачать одне й те саме старе значення. <code>setCount(prev =&gt; prev + 1)</code> отримує
        найсвіжіше значення з черги оновлень.
      </p>
      <Demo title="Тричі +1" source={source}>
        <PlusThree />
      </Demo>

      <h3>2. State не змінюється одразу</h3>
      <p>
        Після <code>setCount(5)</code> змінна <code>count</code> у тому ж обробнику все ще стара:
        нове значення з'явиться лише в наступному рендері. State — це «знімок» на момент рендеру.
      </p>
      <Demo title="Застаріле замикання (натисни «через 2с», а потім кілька разів «+1 зараз»)">
        <StaleClosure />
      </Demo>

      <h3>3. Об'єкти та масиви — тільки нові копії</h3>
      <p>
        React порівнює state за посиланням. Якщо змінити об'єкт «на місці» і передати той самий об'єкт у setter,
        React вирішить, що нічого не змінилося. Використовуй spread (<code>...</code>), <code>map</code>,
        <code>filter</code>, <code>concat</code>; уникай <code>push</code>, <code>splice</code>, <code>sort</code> на
        state-масиві і присвоєння полям state-об'єкта.
      </p>
      <Demo title="Мутація vs нова копія">
        <ImmutableUpdate />
      </Demo>
      <div className="note">
        Після кліку на ❌ здається, що нічого не сталося. Але дані вже змінено — натисни будь-яку ✅ кнопку, і
        «приховані» зміни раптом з'являться. Саме такі баги найважче шукати.
      </div>

      <Exercise file="src/topics/06-updating-state/Exercise.tsx">
        <MyExercise />
      </Exercise>
    </>
  )
}
