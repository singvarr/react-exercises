import { useState } from "react";

/**
 * ВПРАВА: вирішити, що в Context, а що в локальний state.
 *
 * Тут кошик інтернет-магазину. Кількість товарів у кошику (cartCount) потрібна
 * у Header (значок кошика) і в ProductCard (кнопка "Додати"), тому її прокидають
 * через три рівні props.
 *
 * 1. Винеси cartCount у CartContext (з функцією addToCart) і прибери prop drilling.
 * 2. Стан "розгорнутий/згорнутий опис" (expanded) у ProductCard — залиш локальним.
 *    Чому його НЕ варто класти в контекст? Запиши відповідь коментарем.
 * 3. Додай у контекст removeFromCart і кнопку "−" в Header (не нижче нуля).
 *
 * Питання для обговорення:
 *  - Значення інпуту пошуку — Context чи state? А обраний користувачем язик інтерфейсу?
 *  - Що станеться з продуктивністю, якщо покласти в контекст ВСЕ?
 */
function Header({ cartCount }: { cartCount: number }) {
    return <div className="box">🛒 У кошику: {cartCount}</div>;
}

function ProductCard({ title, addToCart }: { title: string; addToCart: () => void }) {
    const [expanded, setExpanded] = useState(false);

    return (
        <div className="box">
            <b>{title}</b>
            {" "}
            <button onClick={() => setExpanded(!expanded)}>{expanded ? "Згорнути" : "Опис"}</button>
            {expanded && <p>Дуже корисний товар.</p>}
            <button onClick={addToCart}>Додати</button>
        </div>
    );
}

function ProductList({ addToCart }: { addToCart: () => void }) {
    return (
        <>
            <ProductCard title="Клавіатура" addToCart={addToCart} />
            <ProductCard title="Мишка" addToCart={addToCart} />
        </>
    );
}

function Main({ addToCart }: { addToCart: () => void }) {
    return <ProductList addToCart={addToCart} />;
}

export default function Exercise() {
    const [cartCount, setCartCount] = useState(0);
    const addToCart = () => setCartCount(cartCount + 1);

    return (
        <div>
            <Header cartCount={cartCount} />
            <Main addToCart={addToCart} />
        </div>
    );
}
