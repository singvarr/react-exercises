import { LESSON } from "../config";
import type { Topic } from "./types";

export type { Topic } from "./types";

const lessons = import.meta.glob<Topic[]>("./*/index.ts", { eager: true, import: "topics" });
const lessonTopics = lessons[`./${LESSON}/index.ts`];

if (!lessonTopics) {
    const available = Object.keys(lessons).map((p) => p.split("/")[1]).join(", ");
    throw new Error(`Урок "${LESSON}" не знайдено в src/lessons. Доступні: ${available}`);
}

export const topics: Topic[] = lessonTopics;
