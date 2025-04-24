'use client';
// import React, { useState } from 'react';
import styles from './post.module.css';
import Image from 'next/image';
// import { useRouter } from 'next/navigation';
// import { getPosts } from '@/services/post';

export default function Post({ post }) { 
  return (
    <div className={styles.post}>
      <div className={styles.postHeader}>
        <div className={styles.postUser}>
          <Image
            src={post.user.avatar}
            alt={post.user.nickname}
            width={50}
            height={50}
          />
        </div>
        <div className={styles.postUserInfo}>
          <h2>{post.user.nickname}</h2>
          <span className={styles.postDate}>{post.createdAt}</span>
        </div>
        <div className={styles.postContent}>
          <p>{post.content}</p>
        </div>
        <div className={styles.postImage}>
          <Image
            src={post.image}
            alt={post.title}
            width={500}
            height={500}
          />
        </div>
        <div className={styles.postActions}>
          <button>Like</button>
          <button>Comment</button>
          <button>Share</button>
        </div>
      </div>
    </div>
  )
}
