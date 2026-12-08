import { useState } from "react";

/**
 * ВПРАВА: "підняття стану" (lifting state up).
 *
 * Зараз кожен TemperatureInput зберігає своє значення сам, тому поля не пов'язані.
 *
 * 1. Перенеси state у компонент Exercise (батько) — зберігай температуру в °C.
 * 2. Передай у TemperatureInput через props: value і onChange.
 *    TemperatureInput більше НЕ повинен мати власного useState.
 * 3. Поле °F має показувати перераховане значення (F = C * 9/5 + 32),
 *    а при введенні у °F — оновлювати °C (C = (F - 32) * 5/9).
 * 4. Під полями виведи: "Вода кипить" якщо C >= 100.
 *
 * Питання на подумати: де тепер "джерело правди"? Що з цього props, а що state?
 */
function TemperatureInput({ scale }: { scale: "C" | "F" }) {
    const [value, setValue] = useState("");

    return (
        <label className="row">
            °{scale}: <input value={value} onChange={(e) => setValue(e.target.value)} />
        </label>
    );
}

export default function Exercise() {
    return (
        <div>
            <TemperatureInput scale="C" />
            <TemperatureInput scale="F" />
        </div>
    );
}
