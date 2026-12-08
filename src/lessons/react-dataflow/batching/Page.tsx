import { Exercise } from "../../../components/Exercise";
import MyExercise from "./Exercise";

export default function Page() {
    return (
        <>
            <h2>Batching (додатково)</h2>
            <p>
                <b>Batching</b>
                {" "}
                — це коли React збирає кілька оновлень state в одну «пачку» і робить лише
{" "}
<b>один</b>
          ре-рендер замість кількох. Це як офіціант, який чекає, поки ви продиктуєте все замовлення, а не бігає на
          кухню після кожної страви.
            </p>
            <ul>
                <li>
                    До React 18 батчились лише оновлення всередині обробників подій React (<code>onClick</code>
                    {" "}
                    тощо).
</li>
                <li>
                    З React 18 діє
{" "}
<b>автоматичний batching</b>
: також у
                    {" "}
<code>setTimeout</code>
, промісах,
                    {" "}
<code>fetch</code>
, нативних подіях.
                </li>
                <li>
                    Відмовитися від batching можна через
{" "}
<code>flushSync</code>
                    {" "}
                    з
{" "}
<code>react-dom</code>
                    {" "}
                    — потрібно рідко,
                    наприклад коли одразу після оновлення треба прочитати щось з DOM.
</li>
            </ul>
            <div className="note">
                Наслідок batching: state не оновлюється «посередині» обробника. Ось чому <code>setCount(count + 1)</code>
                двічі поспіль дає +1, а не +2 (див. сторінку «Правильне оновлення state»).
      </div>

            <Exercise file="batching/Exercise.tsx">
                <MyExercise />
            </Exercise>
        </>
    );
}
