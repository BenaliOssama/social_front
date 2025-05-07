'use client';

import { use } from 'react'; // ✅ Required in Next.js 14+
import styles from "./page.module.css";
import Navbar from "@/components/naveBar/nave";
import Post from "@/components/post/post";
import Menu from "@/components/menu/menu";
import Contacts from "@/components/contacts/contacs";
import Profile from "@/components/profile/profile";
import { getPostById } from "@/services/posts";
import { useEffect, useState } from "react";

export default function PostPage({ params }) {
  const { id: postId } = use(params)
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchPost() {
      try {
        const fetchedPost = await getPostById(postId);
        setPost(await fetchedPost);
      } catch (error) {
        console.error("Failed to fetch post:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchPost();
  }, [postId]);

  return (
    <div className={styles.page}>
      <Navbar />
      <main className={styles.main}>
        <div className={styles.leftSidebar}>
          <Profile />
          <Menu />
        </div>
        <div className={styles.container}>
          <div className={styles.posts}>
            {loading && <p>Loading post...</p>}
            {!loading && post && <Post post={post} />}
            {!loading && !post && <p>Post not found.</p>}
          </div>
        </div>
        <Contacts />
      </main>
    </div>
  );
}
