'use client'
// import React, { useState } from 'react';
import styles from "./post.module.css";
import Image from "next/image";
import { BiHeart, BiComment,BiShareAlt} from "react-icons/bi";
import isValidUrl from "@/utils/valideUrl";
const userAnonymous = {
  avatar: 'https://loremfaces.net/96/id/1.jpg',
  username: 'Anonymous',
  image: 'https://picsum.photos/id/1015/300/200',
};
export default function Post({ post }) {
  return (
    <div className={styles.post}>
      <div className={styles.postHeader}>
        <div className={styles.postUser}>
          <Image
            className={styles.avatar}
            src={post.avatar || userAnonymous.avatar}
            alt={post.username || userAnonymous.username}
            width={40}
            height={40}
          />
        </div>
        <div className={styles.postUserInfo}>
          <h3>{post.username}</h3>
          <span className={styles.postDate}>{post.createdAt}</span>
        </div>
      </div>
      <div className={styles.postContent}>
        {isValidUrl(post.image) ? (
          <Image
            className={styles.postImage}
            src={post.image}
            alt={post.content}
            width={500}
            height={300}
          />
        ) :""
        }
        <p className={styles.content}>{post.content}</p>
      </div>
      <div className={styles.postActions}>
        <div className={styles.postActionsLeft}>
        <button>
          <BiHeart className={styles.postIcon} />
          <span className={styles.postLikeCount}>{post.likes}</span>
        </button>
        <button>
          <BiComment  className={styles.postIcon} />
          <span className={styles.postCommentCount}>{post.comments}</span>
        </button>
            </div>
          <div className={styles.postActionsRight}>
          <button>
          <BiShareAlt className={styles.postIcon} />
        </button>
        </div>
      </div>
    </div>
  );
}
