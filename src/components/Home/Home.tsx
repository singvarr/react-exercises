import { Link } from "react-router-dom";
import { LESSON_DIR } from "../../config";
import { topics } from "../../lessons";
import "./Home.scss";

export function Home() {
    return (
        <>
            <h2>React: базові питання та вправи</h2>
            <p>
                Кожна сторінка — одне питання. Там є коротке пояснення і вправа. Вправи лежать у файлах <code>{`${LESSON_DIR}/*/Exercise.tsx`}</code>
                : редагуй їх, а сторінка
                оновиться сама.
</p>
            <ol className="home__list">
                {topics.map((t) => (
                    <li key={t.path}>
                        <Link to={`/${t.path}`}>{t.title}</Link>
                        <div className="home__question">{t.question}</div>
                    </li>
                ))}
            </ol>
        </>
    );
}
