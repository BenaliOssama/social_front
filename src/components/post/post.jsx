"use client";
// import React, { useState } from 'react';
import styles from "./post.module.css";
import Image from "next/image";
import { BiHeart, BiComment,BiShareAlt} from "react-icons/bi";
// import { useRouter } from 'next/navigation';
// import { getPosts } from '@/services/post';

export default function Post({ post }) {
  return (
    <div className={styles.post}>
      <div className={styles.postHeader}>
        <div className={styles.postUser}>
          <Image
            className={styles.avatar}
            src={post.user.avatar}
            alt={post.user.nickname}
            width={40}
            height={40}
          />
        </div>
        <div className={styles.postUserInfo}>
          <h3>{post.user.nickname}</h3>
          <span className={styles.postDate}>{post.createdAt}</span>
        </div>
      </div>
      <div className={styles.postContent}>
        <Image
          className={styles.postImage}
          src={post.image}
          alt={post.title}
          width={500}
          height={500}
        />
        <p className={styles.content}>{post.content}</p>
      </div>
      <div className={styles.postActions}>
        <div className={styles.postActionsLeft}>
        <button>
          <BiHeart className={styles.postIcon} />
        </button>
        <button>
          <BiComment  className={styles.postIcon} />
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
