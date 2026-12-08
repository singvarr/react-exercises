import { Exercise } from "../../../components/Exercise";
import MyExercise from "./Exercise";

export default function Page() {
    return (
        <>
            <h2>Як правильно оновлювати state</h2>
            <h3>1. Якщо нове значення залежить від старого — передавай функцію</h3>
            <p>
                <code>setCount(count + 1)</code>
                {" "}
                бере
{" "}
<code>count</code>
                {" "}
                з поточного рендеру. Якщо викликати таке кілька разів
                поспіль, усі виклики бачать одне й те саме старе значення.<code>setCount(prev =&gt; prev + 1)</code>
                {" "}
                отримує
                найсвіжіше значення з черги оновлень.
</p>

            <h3>2. State не змінюється одразу</h3>
            <p>
                Після <code>setCount(5)</code>
                {" "}
                змінна
{" "}
<code>count</code> у тому ж обробнику все ще стара:
          нове значення з'явиться лише в наступному рендері. State — це «знімок» на момент рендеру.
            </p>

            <h3>3. Об'єкти та масиви — тільки нові копії</h3>
            <p>
                React порівнює state за посиланням. Якщо змінити об'єкт «на місці» і передати той самий об'єкт у setter,
                React вирішить, що нічого не змінилося. Використовуй spread (<code>...</code>
                ),
{" "}
<code>map</code>
,
                <code>filter</code>
                ,
{" "}
<code>concat</code>
; уникай
                {" "}
<code>push</code>
,
                {" "}
<code>splice</code>
,
                {" "}
<code>sort</code> на
          state-масиві і присвоєння полям state-об'єкта.
            </p>

            <Exercise file="updating-state/Exercise.tsx">
                <MyExercise />
            </Exercise>
        </>
    );
}
