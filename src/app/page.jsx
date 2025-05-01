"use client";

import styles from "./page.module.css";
import Navbar from "@/components/naveBar/nave";
import Post from "@/components/post/post";
import CreatePost from "@/components/createPost/createPost";
import Menu from "@/components/menu/menu";
import Contacts from "@/components/contacts/contacs";
import Profile from "@/components/profile/profile";
import { getPosts } from "@/services/posts";
import { useEffect, useState } from "react";

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [offset, setOffset] = useState(0);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const fetchPosts = async () => {
    if (loading || !hasMore) return;

    setLoading(true);
    const params = {
      limit: 10,
      offset,
    };

    try {
      const fetchedPosts = await getPosts(params);

      if (!fetchedPosts || fetchedPosts.length === 0) {
        setHasMore(false);
      } else {
        setPosts((prev) => [...prev, ...fetchedPosts]);
        setOffset((prevOffset) => prevOffset + 10);
      }
    } catch (error) {
      console.error("Error fetching posts:", error);
    } finally {
      setLoading(false);
    }
  };

  // Initial fetch
  useEffect(() => {
    fetchPosts();
  }, []);

  // Scroll handler
  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + window.scrollY >=
          document.body.offsetHeight - 100 &&
        !loading &&
        hasMore
      ) {
        fetchPosts();
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [loading, hasMore]);

  return (
      <div className={styles.page}>
        <Navbar />
        <main className={styles.main}>
          <div className={styles.leftSidebar}>
            <Profile />
            <Menu />
          </div>
          <div className={styles.container}>
            <CreatePost />
            <div className={styles.posts}>
              {posts && posts.length > 0 ? (
                posts.map((post, index) => (
                  <Post key={`${post.id}-${index}`} post={post} />
                ))
              ) : (
                <div className={styles.noPosts}>No posts available</div>
              )}
              {loading && (
                <div className={styles.loading}>Loading more posts...</div>
              )}
              {!hasMore && (
                <div className={styles.noMorePosts}>No more posts to load</div>
              )}
            </div>
          </div>
          <Contacts />
        </main>
      </div>
  );
}
