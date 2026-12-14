import { useEffect, useState } from "react";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import type { Post } from "../posts";
import { PostBody } from "../PostBody";
import { LikeButton } from "../LikeButton";
import "./PostCard.scss";

const WORDS_PER_MINUTE = 200;

type PostCardProps = {
    post: Post;
    expandedPostId: number | null;
    setExpandedPostId: (id: number | null) => void;
    onLikesChange: (postId: number, count: number) => void;
};

export function PostCard({ post, expandedPostId, setExpandedPostId, onLikesChange }: PostCardProps) {
    const [readingTime, setReadingTime] = useState(0);

    useEffect(() => {
        const words = post.text.split(/\s+/).length;
        setReadingTime(Math.max(1, Math.ceil(words / WORDS_PER_MINUTE)));
    }, [post.text]);

    return (
        <Card variant="outlined" className="post-card">
            <CardContent>
                <Typography component="h4" className="post-card__title">{post.title}</Typography>
                <Typography variant="caption" color="text.secondary">
                    {post.author} · {post.date} · {readingTime} min read
                </Typography>
                <PostBody
                    postId={post.id}
                    text={post.text}
                    expandedPostId={expandedPostId}
                    setExpandedPostId={setExpandedPostId}
                />
            </CardContent>
            <CardActions>
                <LikeButton postId={post.id} onLikesChange={onLikesChange} />
            </CardActions>
        </Card>
    );
}
