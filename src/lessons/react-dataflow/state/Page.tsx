import { Exercise } from "../../../components/Exercise";
import MyExercise from "./Exercise";
import PasswordExercise from "./PasswordExercise";

export default function Page() {
    return (
        <>
            <h2>State і контрольований input</h2>
            <p>
                <b>State</b>
{' '}
— це дані, які належать компоненту і можуть змінюватися з часом (лічильник, текст у полі,
          відкрите/закрите меню). Оголошуємо його через<code>useState</code>
, який повертає пару:
          поточне значення і функцію для його зміни. Коли викликаємо цю функцію, React<i>заново рендерить</i>
                компонент з новим значенням.
      </p>
            <p>
                Звичайна змінна (<code>let count = 0</code>
) так не працює: вона скидається при кожному рендері,
          і React не знає, що треба оновити екран.
</p>

            <h3>Контрольований input</h3>
            <p>
                <b>Контрольований</b>
                {" "}
                input — це поле, значення якого зберігається в state. Ми передаємо
<code>value</code>
                {" "}
                зі state і оновлюємо state в
{" "}
<code>onChange</code>
. Так React завжди знає, що в полі,
        і ми можемо будь-коли змінити значення програмно (очистити, перетворити, провалідувати).
            </p>
            <div className="note">
                Якщо передати <code>value</code>
                {" "}
                без
{" "}
<code>onChange</code>
, поле не можна буде редагувати: React щоразу
        повертає туди значення зі state. Протилежність —
<b>неконтрольований</b>
                {" "}
                input
                (<code>defaultValue</code>
                {" "}
                +
{" "}
<code>useRef</code>
), коли значення живе в самому DOM.
            </div>

            <Exercise file="state/PasswordExercise.tsx">
                <PasswordExercise />
            </Exercise>

            <Exercise
                file="state/Exercise.tsx"
                solution={(
<p>
Заведи два state:
{' '}<code>const [email, setEmail] = useState('')</code>
{' '}
і так само для пароля, плюс
{' '}<code>showPassword</code>
{' '}
(boolean). Умова для disabled:
{' '}<code>!email.includes('@') || password.length &lt; 8</code>
.
</p>
)}
            >
                <MyExercise />
            </Exercise>
        </>
    );
}
