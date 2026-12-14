import { useEffect, useState } from "react";
import Button from "@mui/material/Button";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";

type LikeButtonProps = {
    postId: number;
    onLikesChange: (postId: number, count: number) => void;
};

export function LikeButton({ postId, onLikesChange }: LikeButtonProps) {
    const [count, setCount] = useState(0);

    useEffect(() => {
        onLikesChange(postId, count);
    }, [postId, count, onLikesChange]);

    return (
        <Button size="small" startIcon={<FavoriteBorderIcon />} onClick={() => setCount(count + 1)}>
            {count}
        </Button>
    );
}
