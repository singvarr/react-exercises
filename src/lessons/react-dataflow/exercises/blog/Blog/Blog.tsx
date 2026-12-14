import { useCallback, useEffect, useState } from "react";
import Chip from "@mui/material/Chip";
import Typography from "@mui/material/Typography";
import FavoriteIcon from "@mui/icons-material/Favorite";
import { posts } from "../posts";
import { SearchBar } from "../SearchBar";
import { PostList } from "../PostList";
import "./Blog.scss";

export function Blog() {
    const [query, setQuery] = useState("");
    const [foundCount, setFoundCount] = useState(posts.length);
    const [expandedPostId, setExpandedPostId] = useState<number | null>(null);
    const [likes, setLikes] = useState<Record<number, number>>({});
    const [totalLikes, setTotalLikes] = useState(0);

    useEffect(() => {
        setTotalLikes(Object.values(likes).reduce((sum, count) => sum + count, 0));
    }, [likes]);

    const handleLikesChange = useCallback((postId: number, count: number) => {
        setLikes((prev) => ({ ...prev, [postId]: count }));
    }, []);

    return (
        <div className="blog">
            <header className="blog__header">
                <Typography variant="h6" component="h3">Dev notes</Typography>
                <Chip icon={<FavoriteIcon />} label={`${totalLikes} likes`} color="secondary" variant="outlined" />
            </header>

            <SearchBar query={query} onQueryChange={(e) => setQuery(e.target.value)} />

            <Typography variant="body2" color="text.secondary" className="blog__found">
                Found posts: {foundCount}
            </Typography>

            <PostList
                posts={posts}
                query={query}
                onFoundCountChange={setFoundCount}
                expandedPostId={expandedPostId}
                setExpandedPostId={setExpandedPostId}
                onLikesChange={handleLikesChange}
            />
        </div>
    );
}
