const lesson = import.meta.env.VITE_LESSON;

if (!lesson) {
    throw new Error("Не задано VITE_LESSON у файлі .env (наприклад, VITE_LESSON=react-dataflow)");
}

/** Назва поточного уроку: папка в src/lessons. */
export const LESSON: string = lesson;

/** Шлях до папки поточного уроку від кореня проєкту. */
export const LESSON_DIR = `src/lessons/${LESSON}`;
