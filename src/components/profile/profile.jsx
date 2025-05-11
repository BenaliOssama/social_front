import React from 'react'
import { useEffect } from 'react';
import styles from "./profile.module.css";
import Image from "next/image";
import { getProfile } from '@/services/auth';
import { useRouter } from 'next/navigation';
export default function profile() {
  const [user, setUser] = React.useState({
    id: "",
    fullname: "",
    nickname: "",
    avatar: "",
    followers_count: 0,
    following_count: 0,
  });
  const router = useRouter();
  useEffect(() => {
    async function fetchUser() {
      const response = await getProfile();
      if (response.status === 200) {
        const data = await response.json();
        setUser({
          id: data.id,
          fullname: `${data.first} ${data.last}`,
          email: data.email,
          nickname: data.nickname,
          avatar: data.avatar ? `${process.env.MEDIA_URL}${data.avatar}` : "/default-avatar.jpeg",
          followers_count: data.followers_count,
          following_count: data.following_count,
          posts: data.posts,
        });
        // save user id data to local storage
        localStorage.setItem("userInfo", JSON.stringify(data));
      } else {
        return (
          <div className={styles.error}>
            <h2>Error: {response.error}</h2>
            <p>{response.error}</p>
          </div>
        );
      }
    }
    fetchUser();
  }
    , []);
  return (
    <div className={styles.profile}>
      <div className={styles.profileContainer}>
        <div className={styles.profileHeader} onClick={() => router.push(`/profile/${user.id}`)}>
          <Image
            className={styles.avatar}
            src={user.avatar || "/default-avatar.jpeg"}
            alt={user.nickname || "Default Avatar"}
            width={50}
            height={50}
            priority
          />
          <div className={styles.profileInfo}>
            <h3>{user.fullname}</h3>
            <span className={styles.nickname}>{
              user.nickname ? `@${user.nickname}` : user.email
            }</span>
          </div>
        </div>
        <div className={styles.profileStats}>
          <div className={styles.stat}>
            <span className={styles.statNumber}>{user.followers_count ? user.followers_count : 0}</span>
            <span className={styles.statLabel}>Followers</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statNumber}>{user.following_count ? user.following_count : 0}</span>
            <span className={styles.statLabel}>Following</span>
          </div>

        </div>
      </div>
    </div>
  )
}
