"use client"
import { useEffect, useState } from "react";
import styles from "./posts.module.css"
import Post from "../post/post";
import { throttle } from "@/utils/throttle";
import { getPosts } from "@/services/posts";

const Posts = ({ body, lien }) => {
    const [posts, setPosts] = useState([]);
    const [last_id, setLastId] = useState(null);
    const [creation_time, setLastPostCreatedAt] = useState(null);
    const [loading, setLoading] = useState(false);
    const [hasMore, setHasMore] = useState(true);

    const fetchPosts = async () => {
        if (loading || !hasMore) return;
        setLoading(true);
        if (last_id && creation_time) {
            body.last_id = last_id;
            body.creation_time = creation_time;
        }
        body.limit = 10;

        try {
            console.log(last_id, creation_time)
            const fetchedPosts = await getPosts(body, lien);
            if (!fetchedPosts || fetchedPosts.length === 0) {
                setHasMore(false);
            } else {
                setPosts((prev) => [...prev, ...fetchedPosts]);
                const lastPost = fetchedPosts[fetchedPosts.length - 1];
                setLastId(lastPost.id);
                setLastPostCreatedAt(lastPost.created_at);
            }
        } catch (error) {
            console.error("Error fetching posts:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        throttle(fetchPosts(), 3000);
    }, []);

    useEffect(() => {
        const handleScroll = () => {
            if (
                window.innerHeight + window.scrollY >= document.body.offsetHeight - 100 &&
                !loading &&
                hasMore
            ) {
                throttle(fetchPosts(), 3000)
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, [loading, hasMore]);
    return (
        <>
            {posts && posts.length > 0 ? posts.map((post, index) => {
                return <Post key={`${post.id}-${index}`} post={post} />
            }) : <div className={styles.noPosts} style={{ textAlign: "center" }}>no posts!</div>}
        </>
    );
}

export default Posts;