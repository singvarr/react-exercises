/**
 * ВПРАВА: контекст мови інтерфейсу.
 *
 * 1. Створи LanguageContext (createContext) зі значенням { lang: 'uk' | 'en', setLang }.
 * 2. Створи LanguageProvider, який зберігає lang у useState, і обгорни ним дерево в Exercise.
 * 3. Створи хук useLanguage(), що кидає помилку, якщо його викликали поза провайдером.
 * 4. Header і Footer мають показувати текст відповідною мовою
 *    (словник нижче), а LangSwitcher — перемикати мову.
 * 5. Зверни увагу: Layout НЕ повинен отримувати жодних props про мову.
 */
const dict = {
    uk: { title: "Вітаємо!", footer: "Усі права захищені", switch: "Switch to English" },
    en: { title: "Welcome!", footer: "All rights reserved", switch: "Перемкнути на українську" }
};

function Header() {
    return <h4>{dict.uk.title}</h4>;
}

function Footer() {
    return <small>{dict.uk.footer}</small>;
}

function LangSwitcher() {
    return <button>{dict.uk.switch}</button>;
}

function Layout() {
    return (
        <div className="box">
            <Header />
            <LangSwitcher />
            <div><Footer /></div>
        </div>
    );
}

export default function Exercise() {
    return <Layout />;
}
