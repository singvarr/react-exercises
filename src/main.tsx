import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.scss";
import App from "./App.tsx";

// StrictMode навмисно вимкнено: у dev-режимі він рендерить компоненти двічі,
// і лічильники рендерів у прикладах показували б подвоєні числа.
createRoot(document.getElementById("root")!).render(
    <BrowserRouter>
        <App />
    </BrowserRouter>
);
