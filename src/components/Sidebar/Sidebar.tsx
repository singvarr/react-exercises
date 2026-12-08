import clsx from "clsx";
import { Link, NavLink } from "react-router-dom";
import { topics } from "../../lessons";
import "./Sidebar.scss";

export function Sidebar({ className }: { className?: string }) {
    return (
        <aside className={clsx("sidebar", className)}>
            <h1 className="sidebar__title"><Link to="/">⚛️ React-вправи</Link></h1>
            <ol className="sidebar__list">
                {topics.map((t) => (
                    <li key={t.path}>
                        <NavLink
                            to={`/${t.path}`}
                            className={({ isActive }) => clsx("sidebar__link", { "sidebar__link--active": isActive })}
                        >
                            {t.title}
                        </NavLink>
                    </li>
                ))}
            </ol>
        </aside>
    );
}
