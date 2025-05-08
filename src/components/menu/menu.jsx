'use client';

import { usePathname } from 'next/navigation'
import Link from 'next/link';
import { BiHomeSmile, BiUser, BiConversation } from 'react-icons/bi';
import { MdOutlineEvent } from 'react-icons/md';
import styles from './menu.module.css'; // Adjust according to your actual styles file

const Menu = () => {
  const pathname = usePathname();
  const isActive = (path) => pathname === path ? styles.active : '';
  return (
    <div className={styles.menu}>
      <ul className={styles.menuList}>
          <Link href="/" className={`${styles.listItem} ${isActive('/')}`}>
              <BiHomeSmile className={styles.menuIcon} />
              Feed
          </Link>
          <Link href="/profile/0" className={`${styles.listItem} ${isActive('/profile')}`}>
              <BiUser className={styles.menuIcon} />
              Profile
          </Link>
          <Link href="/events" className={`${styles.listItem} ${isActive('/events')}`}>
              <MdOutlineEvent className={styles.menuIcon} />
              Events
          </Link>
          <Link href="/chat" className={`${styles.listItem} ${isActive('/chat')}`}>
              <BiConversation className={styles.menuIcon} />
              chat
          </Link>
      </ul>
    </div>
  );
};

export default Menu;
