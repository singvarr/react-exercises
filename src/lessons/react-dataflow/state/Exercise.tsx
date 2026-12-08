/**
 * ВПРАВА: форма реєстрації з контрольованими полями.
 *
 * 1. Зроби поля "email" і "пароль" контрольованими (useState + value + onChange).
 * 2. Під полем пароля покажи лічильник символів: "Символів: 5 / мін. 8".
 * 3. Кнопка "Зареєструватися" має бути disabled, поки email не містить "@"
 *    або пароль коротший за 8 символів.
 * 4. Додай чекбокс "показати пароль" (type="password" ↔ type="text").
 *    Підказка: у чекбокса керуємо через checked + onChange.
 * 5. Після натискання кнопки покажи alert з email і очисти обидва поля.
 */
export default function Exercise() {
    return (
        <form onSubmit={(e) => e.preventDefault()}>
            <div className="row">
                <input placeholder="email" />
                <input placeholder="пароль" type="password" />
                <button type="submit">Зареєструватися</button>
            </div>
        </form>
    );
}
