import clsx from "clsx";
import type { ReactNode } from "react";
import { Checklist } from "../Checklist";
import "./Exercise.scss";

type ExerciseProps = {
    lessonId: string;
    exerciseName: string;
    title?: string;
    checklist?: string[];
    className?: string;
    children: ReactNode;
};

export function Exercise({ lessonId, exerciseName, title, checklist = [], className, children }: ExerciseProps) {
    return (
        <div className={clsx("exercise", className)}>
            <section className="exercise__main">
                {title && <h2>{title}</h2>}
                {children}
            </section>
            <aside className="exercise__checklist">
                <h3>Чекліст</h3>
                <Checklist lessonId={lessonId} exerciseName={exerciseName} items={checklist} />
            </aside>
        </div>
    );
}
