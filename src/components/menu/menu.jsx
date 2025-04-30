'use client';

import { usePathname } from 'next/navigation'
import Link from 'next/link';
import { BiHomeSmile, BiUser, BiGroup } from 'react-icons/bi';
import { RiUserCommunityLine } from 'react-icons/ri';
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
          <Link href="/community" className={`${styles.listItem} ${isActive('/community')}`}>
              <BiGroup className={styles.menuIcon} />
              Friends
          </Link>
          <Link href="/groups" className={`${styles.listItem} ${isActive('/groups')}`}>
              <RiUserCommunityLine className={styles.menuIcon} />
              Groups
          </Link>
          <Link href="/events" className={`${styles.listItem} ${isActive('/events')}`}>
              <MdOutlineEvent className={styles.menuIcon} />
              Events
          </Link>
      </ul>
    </div>
  );
};

export default Menu;
