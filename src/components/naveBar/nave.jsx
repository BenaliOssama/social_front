'use client';
import React, { use } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
// import logo from '@/assets/logo.png';
import { BiSearch } from 'react-icons/bi';

import styles from './nave.module.css';
import { logout } from '@/services/auth';

export default function NavBar() {
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  const handleProfile = () => {
    router.push('/profile');
  };

  const handleSelect = (e) => {
    const value = e.target.value;
    if (value === 'profile') handleProfile();
    else if (value === 'logout') handleLogout();
    e.target.value = 'profile';
  };

  const user = {
    nickname: 'John Doe',
    email: 'john@example.com',
    avatar: 'https://loremfaces.net/96/id/1.jpg',
  };

  return (
    <nav className={styles.navbar}>
      <div className={styles.navebarLogo}>
        <Image src={user.avatar} alt='logo' width={50} height={50} />
      </div>
      <div className={styles.navSearch}>
        <form className={styles.searchForm}>
          <input type='text' className={styles.searchInput} />
          <button type='submit' className={styles.searchSubmit}>
            Search
            <BiSearch className={styles.searchIcon} />
          </button>
        </form>
      </div>
      <div className={styles.profileAvatar}>
        <Image src={user.avatar} alt='avatar' width={50} height={50} className={styles.avatar} />
        <div className={styles.profileDropdown}>
          <select onChange={handleSelect} defaultValue='profile' className={styles.profileSelect}>
            <option value='profile'>{user.nickname}</option>
            <option value='settings'>Settings</option>
            <option value='logout'>Logout</option>
          </select>
        </div>
      </div>
    </nav>
  );
}
