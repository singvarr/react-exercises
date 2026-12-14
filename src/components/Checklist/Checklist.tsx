import { useState } from "react";
import clsx from "clsx";
import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormGroup from "@mui/material/FormGroup";
import { Checkmark } from "../Checkmark";
import type { SavedProgress } from "./savedProgress";

import "./Checklist.scss";

type ChecklistProps = {
    lessonId: string;
    exerciseName: string;
    items: string[];
    className?: string;
};

export function Checklist({ lessonId, exerciseName, items, className }: ChecklistProps) {
    const storageKey = `checklist-progress:${lessonId}:${exerciseName}`;

    const loadCompletedExercises = (): string[] => {
        try {
            const raw = localStorage.getItem(storageKey);

            if (!raw) {
                return [];
            }

            const progress = JSON.parse(raw) as SavedProgress;

            return Array.isArray(progress.completedExercises) ? progress.completedExercises : [];
        } catch {
            return [];
        }
    };

    const saveProgress = (completedExercises: string[]) => {
        const progress: SavedProgress = { lessonId, exerciseName, completedExercises };

        localStorage.setItem(storageKey, JSON.stringify(progress));
    };

    const [completed, setCompleted] = useState<string[]>(loadCompletedExercises);

    const toggleItem = (item: string, checked: boolean) => {
        const next = checked
            ? [...completed, item]
            : completed.filter((completedItem) => completedItem !== item);

        setCompleted(next);
        saveProgress(next);
    };

    return (
        <FormGroup className={clsx("checklist", className)}>
            {items.map((item) => (
                <FormControlLabel
                    key={item}
                    className="checklist__item"
                    sx={{ alignItems: "flex-start" }}
                    label={item}
                    control={(
                        <Checkbox
                            sx={{ pt: "2px" }}
                            checked={completed.includes(item)}
                            onChange={(_, checked) => toggleItem(item, checked)}
                            icon={<Checkmark checked={false} />}
                            checkedIcon={<Checkmark checked />}
                        />
                    )}
                />
            ))}
        </FormGroup>
    );
}
