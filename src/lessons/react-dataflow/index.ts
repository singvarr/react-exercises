import type { Topic } from "../types";
import BasicStatePage from "./exercises/basic-state/Page";
import TwoStepLoginPage from "./exercises/two-step-login/Page";
import PropsDrillingPage from "./exercises/props-drilling/Page";
import BlogPage from "./exercises/blog/Page";

export const LESSON_ID = "react-dataflow";

export const topics: Topic[] = [
    {
        path: "basic-state",
        title: "State і контрольований input",
        question: "Навіщо потрібен стейт? Як прив'язати значення інпуту до стейта?",
        Page: BasicStatePage
    },
    {
        path: "two-step-login",
        title: "Двокроковий вхід",
        question: "Як розбити форму входу на кроки?",
        Page: TwoStepLoginPage
    },
    {
        path: "props-drilling",
        title: "Props drilling",
        question: "Як передати state з верхнього компонента в найглибший через props?",
        Page: PropsDrillingPage
    },
    {
        path: "blog",
        title: "Blog: рефакторинг потоку даних",
        question: "Як прибрати зайвий props drilling, зворотний потік даних і state для похідних даних?",
        Page: BlogPage
    }
];
