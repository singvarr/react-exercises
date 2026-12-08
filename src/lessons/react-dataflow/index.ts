import type { Topic } from "../types";
import StatePage from "./state/Page";
// import PropsVsStatePage from "./props-vs-state/Page";
// import ContextPage from "./context/Page";
// import ContextVsStatePage from "./context-vs-state/Page";
// import RerenderPage from "./rerender/Page";
// import UpdatingStatePage from "./updating-state/Page";
// import BatchingPage from "./batching/Page";

// Тимчасово вимкнено всі вправи, крім "state" (Password input)
export const topics: Topic[] = [
    {
        path: "state",
        title: "State і контрольований input",
        question: "Навіщо потрібен стейт? Як прив'язати значення інпуту до стейта?",
        Page: StatePage
    }
    // {
    //     path: "props-vs-state",
    //     title: "Props vs State",
    //     question: "В чому різниця між пропсами та стейтом?",
    //     Page: PropsVsStatePage
    // },
    // { path: "context", title: "Context", question: "Як працює контекст?", Page: ContextPage },
    // {
    //     path: "context-vs-state",
    //     title: "Context vs State",
    //     question: "Коли потрібен контекст, а коли стейт?",
    //     Page: ContextVsStatePage
    // },
    // { path: "rerender", title: "Що викликає ре-рендер", question: "Що викликає ререндер?", Page: RerenderPage },
    // {
    //     path: "updating-state",
    //     title: "Правильне оновлення state",
    //     question: "Як правильно змінювати стейт?",
    //     Page: UpdatingStatePage
    // },
    // {
    //     path: "batching",
    //     title: "Batching (додатково)",
    //     question: "Опціонально: що таке батчинг оновлень стейта?",
    //     Page: BatchingPage
    // }
];
