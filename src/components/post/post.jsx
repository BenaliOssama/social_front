'use client';

import { useState } from 'react';
import styles from "./post.module.css";
import Image from "next/image";
import { BiHeart, BiComment, BiShareAlt } from "react-icons/bi";
import { formatDate } from "@/utils/formateDate";
import isValidUrl from "@/utils/valideUrl";

// Optional: replace with actual API request
const likePost = async (postId) => {
  try {
    await fetch(`${process.env.BACKEND_URL}/api/posts/${postId}/like`, {
      method: 'POST',
      credentials: 'include',
    });
  } catch (err) {
    console.error("Error liking post", err);
  }
};

export default function Post({ post }) {
  const avatarSrc = post.avatar != null ? `${process.env.MEDIA_URL}${post.avatar}` : "/default-avatar.jpeg";
  const imageSrc = post.image != null ? `${process.env.MEDIA_URL}${post.image}` : "";
  const username = post.username || `${post.first_name}${post.last_name}`;

  const [likes, setLikes] = useState(post.likes || 0);
  const [liked, setLiked] = useState(false);

  const handleLike = async () => {
    if (liked) return
    setLikes(likes + 1);
    setLiked(true);
    await likePost(post.id);
  };

  return (
    <div className={styles.post}>
      <div className={styles.postHeader}>
        <div className={styles.postUser}>
          <Image
            className={styles.avatar}
            src={avatarSrc}
            alt='avatar'
            width={40}
            height={40}
            priority
          />
        </div>
        <div className={styles.postUserInfo}>
          <h3>{username}</h3>
          <span className={styles.postDate}>{formatDate(post.created_at)}</span>
        </div>
      </div>

      <div className={styles.postContent}>
        {isValidUrl(imageSrc) && (
          <Image
            className={styles.postImage}
            src={imageSrc}
            alt="image"
            width={500}
            height={300}
          />
        )}
        <p className={styles.content}>{post.content}</p>
      </div>

      <div className={styles.postActions}>
        <div className={styles.postActionsLeft}>
          <button onClick={handleLike}>
            <BiHeart className={liked ? styles.postIconLiked : styles.postIcon} />
            <span className={styles.postLikeCount}>{likes}</span>
          </button>
          <button>
            <BiComment className={post.engagment === 0 ? styles.postIconLike : styles.postIcon} />
            <span className={styles.postCommentCount}>{post.comments || 0}</span>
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
