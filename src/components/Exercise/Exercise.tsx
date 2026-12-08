import type { ReactNode } from "react";
import { Checklist } from "../Checklist";
import "./Exercise.scss";

type ExerciseProps = {
    title?: string;
    checklist?: string[];
    children: ReactNode;
};

export function Exercise({ title, checklist = [], children }: ExerciseProps) {
    return (
        <div className="exercise">
            <section className="exercise__main">
                {title && <h2>{title}</h2>}
                {children}
            </section>
            <aside className="exercise__checklist">
                <h3>Чекліст</h3>
                <Checklist items={checklist} />
            </aside>
        </div>
    );
}
