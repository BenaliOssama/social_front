"use client";

import Image from "next/image";
import styles from "./page.module.css";
import Navbar from "@/components/naveBar/nave";
import Post from "@/components/post/post";
import CreatePost from "@/components/createPost/createPost";
import Menu from "@/components/menu/menu";
import Contacts from "../components/contacts/contacs";

const posts = [
  {
    user: {
      nickname: "Jakob Bishop",
      avatar: "https://loremfaces.net/96/id/1.jpg",
    },
    createdAt: "April 24, 2025 at 9:30 AM",
    content:
      "Exploring new UI trends with this 3D-inspired layout. What do you think?",
    title: "3D UI Concept",
    image: "https://picsum.photos/id/1015/300/200",
  },
  {
    user: {
      nickname: "Jakob Bishop",
      avatar: "https://loremfaces.net/96/id/1.jpg",
    },
    createdAt: "April 24, 2025 at 9:30 AM",
    content:
      "Exploring new UI trends with this 3D-inspired layout. What do you think?",
    title: "3D UI Concept",
    image: "https://picsum.photos/id/1015/300/200",
  },
];

export default function Home() {
  return (
    <div className={styles.page}>
      <Navbar />
      <main className={styles.main}>
        <div className={styles.leftSidebar}>
          <Menu />
        </div>
        <div className={styles.container}>
          <CreatePost />
          <div className={styles.posts}>
            {posts.map((post, index) => (
              <Post key={index} post={post} />
            ))}
          </div>
        </div>
        <div className={styles.rightSidebar}></div>
      </main>
      <Contacts />
    </div>
  );
}
