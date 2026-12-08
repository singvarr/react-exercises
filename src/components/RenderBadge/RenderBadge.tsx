import "./RenderBadge.scss";

export function RenderBadge({ count }: { count: number }) {
    return (
<span className="render-badge">
рендерів:
{' '}{count}</span>
);
}
