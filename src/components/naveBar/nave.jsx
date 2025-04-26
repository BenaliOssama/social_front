'use client';
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { BiSearch, BiBell, BiSun, BiMoon } from 'react-icons/bi';

import styles from './nave.module.css';
import { logout } from '@/services/auth';

export default function NavBar() {
  const router = useRouter();
  const [theme, setTheme] = useState('light');

  // Load saved theme from localStorage or use system preference
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const appliedTheme = savedTheme || (systemPrefersDark ? 'dark' : 'light');
    setTheme(appliedTheme);
    document.documentElement.classList.toggle('dark-mode', appliedTheme === 'dark');
    document.documentElement.classList.toggle('light-mode', appliedTheme === 'light');
  }, []);

  // Handle switch
  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.classList.toggle('dark-mode', newTheme === 'dark');
    document.documentElement.classList.toggle('light-mode', newTheme === 'light');
  };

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
      <div className={styles.navActions}>
        <button className={styles.notificationButton}>
          <BiBell className={styles.notificationIcon} />
          <span className={styles.notificationCount}>3</span>
        </button>
        <div className={styles.theamSwitch}>
          <input
            type='checkbox'
            className={styles.themeToggle}
            id='theme-toggle'
            checked={theme === 'dark'}
            onChange={toggleTheme}
          />
          <label for='theme-toggle' className={styles.themeToggleLabel}>
            <BiSun className={`${styles.themeIcon} ${theme === 'light' ? styles.themeIconVisible : ''}`} />
            <BiMoon className={`${styles.themeIcon} ${theme === 'dark' ? styles.themeIconVisible : ''}`} />
          </label>
        </div>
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
