import clsx from "clsx";
import { Link } from "react-router-dom";
import { topics } from "../../lessons";
import "./Home.scss";

export function Home({ className }: { className?: string }) {
    return (
        <div className={clsx("page", "home", className)}>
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
