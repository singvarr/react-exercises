import { useEffect, useState } from "react";
import Typography from "@mui/material/Typography";
import type { Post } from "../posts";
import { PostCard } from "../PostCard";
import "./PostList.scss";

type PostListProps = {
    posts: Post[];
    query: string;
    onFoundCountChange: (count: number) => void;
    expandedPostId: number | null;
    setExpandedPostId: (id: number | null) => void;
    onLikesChange: (postId: number, count: number) => void;
};

export function PostList({
    posts,
    query,
    onFoundCountChange,
    expandedPostId,
    setExpandedPostId,
    onLikesChange
}: PostListProps) {
    const [visiblePosts, setVisiblePosts] = useState<Post[]>(posts);

    useEffect(() => {
        const normalizedQuery = query.trim().toLowerCase();
        setVisiblePosts(posts.filter((post) => post.title.toLowerCase().includes(normalizedQuery)));
    }, [posts, query]);

    useEffect(() => {
        onFoundCountChange(visiblePosts.length);
    }, [visiblePosts, onFoundCountChange]);

    if (visiblePosts.length === 0) {
        return <Typography color="text.secondary">Nothing found 🤷</Typography>;
    }

    return (
        <div className="post-list">
            {visiblePosts.map((post) => (
                <PostCard
                    key={post.id}
                    post={post}
                    expandedPostId={expandedPostId}
                    setExpandedPostId={setExpandedPostId}
                    onLikesChange={onLikesChange}
                />
            ))}
        </div>
    );
}
