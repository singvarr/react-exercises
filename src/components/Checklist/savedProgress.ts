export interface SavedProgress {
    lessonId: string;
    exerciseName: string;
    /** Тексти виконаних пунктів чекліста. */
    completedExercises: string[];
}
