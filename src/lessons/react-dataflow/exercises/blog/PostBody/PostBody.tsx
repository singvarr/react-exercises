import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import "./PostBody.scss";

const PREVIEW_LENGTH = 120;

type PostBodyProps = {
    postId: number;
    text: string;
    expandedPostId: number | null;
    setExpandedPostId: (id: number | null) => void;
};

export function PostBody({ postId, text, expandedPostId, setExpandedPostId }: PostBodyProps) {
    const isExpanded = expandedPostId === postId;
    const isLong = text.length > PREVIEW_LENGTH;

    return (
        <div className="post-body">
            <Typography variant="body2" className="post-body__text">
                {isExpanded || !isLong ? text : `${text.slice(0, PREVIEW_LENGTH)}…`}
            </Typography>
            {isLong && (
                <Button size="small" onClick={() => setExpandedPostId(isExpanded ? null : postId)}>
                    {isExpanded ? "Show less" : "Read more"}
                </Button>
            )}
        </div>
    );
}
