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

  useEffect(() => {
    async function fetchPosts() {
      let params = {
        limit: 10,
        offset: 0,
      };
      const fetchedPosts = await getPosts(params);
      if (!fetchedPosts) {
        // handle error state
        setPosts([]);
        console.error("Error fetching posts:", fetchedPosts.error);
        return;
      }
      setPosts(fetchedPosts);
    }
    fetchPosts();
  }, []);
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
            posts.map((post) => (
              <Post key={post.id} post={post} />
            ))
          ) : (
            <div className={styles.noPosts}>No posts available</div>
          )}
          </div>
        </div>
        <Contacts />
      </main>
    </div>
  );
}
