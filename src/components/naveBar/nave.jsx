"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { deleteCookie } from "@/utils/coockie";
import Image from "next/image";
import { BiSearch, BiBell, BiSun, BiMoon } from "react-icons/bi";

import styles from "./nave.module.css";
import { logout } from "@/services/auth";
import Link from "next/link";

export default function NavBar() {
  const router = useRouter();
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const initialTheme = savedTheme || (systemPrefersDark ? "dark" : "light");

    setTheme(initialTheme);
    document.documentElement.classList.remove("light", "dark");
    document.documentElement.classList.add(initialTheme);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);

    document.documentElement.classList.remove("light", "dark");
    document.documentElement.classList.add(newTheme);
  };

  const handleLogout = () => {
    deleteCookie("session");
    logout();
    localStorage.removeItem("userInfo");
    localStorage.removeItem("theme");
    router.push("/login");
    document.documentElement.classList.remove("light", "dark");
    document.documentElement.classList.add("light");
    setTheme("light");
  };

  const handleProfile = () => {
    router.push("/profile");
  };

  const handleSelect = (e) => {
    const value = e.target.value;
    if (value === "profile") handleProfile();
    else if (value === "logout") handleLogout();
    e.target.value = "profile"; // Reset selection
  };

  const user = {
    nickname: "John Doe",
    email: "john@example.com",
    avatar: "https://loremfaces.net/96/id/1.jpg",
  };

  return (
    <nav className={styles.navbar}>
      <div className={styles.navebarLogo}>
<div className={styles.navebarLogo}>
  <Link href="/" className={styles.logoLink}>
  {theme === 'light' ? (
    <Image
      src="/logo-light.svg"
      alt="logo"
      width={100}
      height={70}
    />
  ) : (
    <Image
      src="/logo-dark.svg"
      alt="logo"
      width={100}
      height={70}
    />
  )}
  </Link>
</div>
      </div>

      <div className={styles.navSearch}>
        <form className={styles.searchForm}>
          <input type="text" className={styles.searchInput} placeholder="Search..." />
          <button type="submit" className={styles.searchSubmit}>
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

        <div className={styles.themeSwitch}>
          <input
            type="checkbox"
            id="theme-toggle"
            className={styles.themeToggle}
            checked={theme === "dark"}
            onChange={toggleTheme}
          />
          <label htmlFor="theme-toggle" className={styles.themeToggleLabel}>
            <BiSun className={`${styles.themeIcon} ${theme === "light" ? styles.themeIconVisible : ""}`} />
            <BiMoon className={`${styles.themeIcon} ${theme === "dark" ? styles.themeIconVisible : ""}`} />
          </label>
        </div>
      </div>

      <div className={styles.profileAvatar}>
        <Image
          src={user.avatar}
          alt="avatar"
          width={50}
          height={50}
          className={styles.avatar}
        />
        <div className={styles.profileDropdown}>
          <select onChange={handleSelect} defaultValue="profile" className={styles.profileSelect}>
            <option value="profile">{user.nickname}</option>
            <option value="settings">Settings</option>
            <option value="logout">Logout</option>
          </select>
        </div>
      </div>
    </nav>
  );
}