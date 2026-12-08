import { Link } from "react-router-dom";
import { topics } from "../../lessons";
import "./Home.scss";

export function Home() {
    return (
        <div className="page">
            <h2>React: вправи</h2>
            <ol className="home__list">
                {topics.map((t) => (
                    <li key={t.path}>
                        <Link to={`/${t.path}`}>{t.title}</Link>
                    </li>
                ))}
            </ol>
        </div>
    );
}
