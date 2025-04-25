'use client';
import React from 'react';
import styles from './createPost.module.css';
import Form from 'next/form'
import Image from 'next/image';
import { BiImage, BiVideo, BiPoll, BiLocationPlus } from 'react-icons/bi';
export default function createPost() {
  return (
    <div className={styles.createPostContainer}>
      <div className={styles.createPostHeader}>
                  <Image
                  className={styles.avatar}
                  src="https://loremfaces.net/96/id/1.jpg"
                  alt="Avatar"
                  width={40}
                  height={40}
                  />
            <Form className={styles.createPostForm}>
                  <input
                  type="text"
                  className={styles.createPostInput}
                  placeholder="What's on your mind?"
                  />
                  <button type="submit" className={styles.createPostButton}>
                  Post
                  </button>
            </Form>
            </div>
            <div className={styles.createPostActions}>
                  <button className={styles.createPostActionButton}>
                  <BiImage className={styles.createPostIcon} />
                  </button>
                  <button className={styles.createPostActionButton}>
                  <BiVideo className={styles.createPostIcon} disabled/>
                  </button>
                  <button className={styles.createPostActionButton}>
                  <BiPoll className={styles.createPostIcon} disabled/>
                  </button>
                  <button className={styles.createPostActionButton} disabled>
                  <BiLocationPlus className={styles.createPostIcon} />
                  </button>
            <select className={styles.createPostSelect}>
                  <option value="public">Public</option>
                  <option value="private">Private</option>
            </select>
            </div>
    </div>
  )
}

