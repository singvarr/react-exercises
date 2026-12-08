import { useState } from "react";

/**
 * ВПРАВА: список справ з правильними (іммутабельними) оновленнями.
 *
 * Зараз код "працює" через раз, бо мутує state. Виправ усі функції:
 *
 * 1. addTodo — додай нову справу, не використовуючи push.
 * 2. toggleTodo — перемкни done у справи з даним id через map (поверни НОВИЙ об'єкт справи).
 * 3. removeTodo — видали справу через filter.
 * 4. Додай кнопку "Додати 3 тестові", яка тричі поспіль викликає setTodos і додає
 *    3 справи. Переконайся, що додаються всі три (підказка: функціональне оновлення).
 * 5. Додай лічильник "виконано X з Y". Чи потрібен для нього окремий useState? (Ні — обчисли.)
 */
type Todo = { id: number; text: string; done: boolean };

let nextId = 3;

export default function Exercise() {
    const [todos, setTodos] = useState<Todo[]>([
        { id: 1, text: "Вивчити useState", done: true },
        { id: 2, text: "Розібратися з Context", done: false }
    ]);
    const [text, setText] = useState("");

    const addTodo = () => {
        todos.push({ id: nextId++, text, done: false }); // ❌
        setTodos(todos);
        setText("");
    };

    const toggleTodo = (id: number) => {
        const todo = todos.find((t) => t.id === id)!;
        todo.done = !todo.done; // ❌
        setTodos(todos);
    };

    const removeTodo = (id: number) => {
        const index = todos.findIndex((t) => t.id === id);
        todos.splice(index, 1); // ❌
        setTodos(todos);
    };

    return (
        <div>
            <div className="row">
                <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Нова справа" />
                <button onClick={addTodo} disabled={!text}>Додати</button>
            </div>
            <ul>
                {todos.map((t) => (
                    <li key={t.id}>
                        <label>
                            <input type="checkbox" checked={t.done} onChange={() => toggleTodo(t.id)} />
                            {" "}
                            <span style={{ textDecoration: t.done ? "line-through" : undefined }}>{t.text}</span>
                        </label>
                        {" "}
                        <button onClick={() => removeTodo(t.id)}>✕</button>
                    </li>
                ))}
            </ul>
        </div>
    );
}
