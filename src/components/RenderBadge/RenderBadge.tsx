import clsx from "clsx";
import "./RenderBadge.scss";

type RenderBadgeProps = { count: number; className?: string };

export function RenderBadge({ count, className }: RenderBadgeProps) {
    return <span className={clsx("render-badge", className)}>рендерів: {count}</span>;
}
