import { useState } from "react";
import { flushSync } from "react-dom";
import { RenderBadge } from "../../../components/RenderBadge";
import { useRenderCount } from "../../../hooks/useRenderCount";

/**
 * ВПРАВА (додаткова): передбач кількість рендерів.
 *
 * Для кожної кнопки СПОЧАТКУ запиши коментарем, на скільки збільшиться лічильник
 * рендерів і яке значення матиме count. Потім перевір.
 *
 *   Кнопка 1: ...
 *   Кнопка 2: ...
 *   Кнопка 3: ...
 *
 * Потім:
 * 1. Кнопка 4 має показати в alert ВИСОТУ списку після додавання елемента.
 *    Зараз вона показує стару висоту. Виправ за допомогою flushSync
 *    (це один з небагатьох випадків, коли він справді потрібен).
 * 2. Поясни своїми словами, навіщо React взагалі групує оновлення.
 */
export default function Exercise() {
    const renders = useRenderCount();
    const [count, setCount] = useState(0);
    const [items, setItems] = useState<string[]>([]);
    const [listEl, setListEl] = useState<HTMLUListElement | null>(null);

    return (
        <div>
            <p>count = {count} <RenderBadge count={renders} /></p>
            <button
                onClick={() => {
                    setCount(count + 1);
                    setCount(count + 1);
                }}
            >
                1
            </button>
            <button
                onClick={() => {
                    setCount((c) => c + 1);
                    setCount((c) => c + 1);
                }}
            >
                2
            </button>
            <button
                onClick={() => {
                    flushSync(() => setCount((c) => c + 1));
                    setCount((c) => c + 1);
                }}
            >
                3
            </button>
            <button
                onClick={() => {
                    setItems([...items, "Елемент " + (items.length + 1)]);
                    alert("Висота списку: " + listEl?.offsetHeight);
                }}
            >
                4: додати і виміряти
            </button>
            <ul ref={setListEl}>
                {items.map((x) => <li key={x}>{x}</li>)}
            </ul>
        </div>
    );
}
