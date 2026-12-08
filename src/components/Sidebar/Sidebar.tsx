import { Link, NavLink } from "react-router-dom";
import { topics } from "../../lessons";
import "./Sidebar.scss";

export function Sidebar() {
    return (
        <aside className="sidebar">
            <h1 className="sidebar__title"><Link to="/">⚛️ React-вправи</Link></h1>
            <ol className="sidebar__list">
                {topics.map((t) => (
                    <li key={t.path}>
                        <NavLink to={`/${t.path}`}>{t.title}</NavLink>
                    </li>
                ))}
            </ol>
        </aside>
    );
}
