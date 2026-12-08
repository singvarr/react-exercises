import { useRef } from "react";

/**
 * Показує, скільки разів компонент відрендерився.
 * (Мутувати ref під час рендеру — не найкраща практика, але для навчання це найпростіший спосіб.)
 */
export function useRenderCount() {
    const count = useRef(0);
    count.current += 1;

    return count.current;
}
