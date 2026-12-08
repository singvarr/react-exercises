import { useState } from "react";
import { RenderBadge } from "../../../components/RenderBadge";
import { useRenderCount } from "../../../hooks/useRenderCount";

/**
 * ВПРАВА: знайди зайві ре-рендери і прибери їх.
 *
 * Крок 1 (передбачення). Перш ніж клікати, запиши коментарем:
 *   скільки разів відрендеряться Search і ExpensiveList, якщо ввести в поле 5 символів?
 *   Потім перевір по лічильниках.
 *
 * Крок 2. ExpensiveList не залежить від тексту пошуку, але рендериться на кожну літеру.
 *   Обгорни його в React.memo. Чи допомогло? Чому ні?
 *   (Підказка: функція onSelect створюється заново на кожен рендер.)
 *
 * Крок 3. Стабілізуй onSelect через useCallback, щоб memo запрацював.
 *
 * Крок 4 (альтернатива без memo). Перенеси state query разом з input в окремий
 *   компонент SearchBox. Чому тепер ExpensiveList не ре-рендериться навіть без memo?
 */
function ExpensiveList({ onSelect }: { onSelect: (item: string) => void }) {
    const renders = useRenderCount();

    return (
        <div className="box">
            ExpensiveList <RenderBadge count={renders} />
            <div>
                {["Яблуко", "Груша", "Слива"].map((x) => (
                    <button key={x} onClick={() => onSelect(x)}>{x}</button>
                ))}
            </div>
        </div>
    );
}

export default function Exercise() {
    const renders = useRenderCount();
    const [query, setQuery] = useState("");
    const [selected, setSelected] = useState<string | null>(null);

    const onSelect = (item: string) => setSelected(item);

    return (
        <div>
            <div>
                Exercise <RenderBadge count={renders} /> обрано: {selected ?? "—"}
            </div>
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Пошук" />
            <ExpensiveList onSelect={onSelect} />
        </div>
    );
}
