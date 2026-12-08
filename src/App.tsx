import { Link, Route, Routes } from "react-router-dom";
import { Home, Layout } from "./components";
import { topics } from "./lessons";

export default function App() {
    return (
        <Layout>
            <Routes>
                <Route path="/" element={<Home />} />
                {topics.map(({ path, Page }) => (
                    <Route key={path} path={`/${path}`} element={<Page />} />
                ))}
                <Route
                    path="*"
                    element={<p className="page">Сторінку не знайдено. <Link to="/">На головну</Link></p>}
                />
            </Routes>
        </Layout>
    );
}
