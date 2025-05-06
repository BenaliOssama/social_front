"use client";

import styles from "./page.module.css";
import Navbar from "@/components/naveBar/nave";
import Menu from "@/components/menu/menu";
import Event from "@/components/event/event";
import Profile from "@/components/profile/profile";
import Contacts from "@/components/contacts/contacs";
import CreateGroup  from "@/components/createGroup/createGroup";
const events = [
  {
    user: {
      nickname: "John Doe",
      avatar: "/images/avatar1.jpg",
    },
    createdAt: "2023-10-01",
    image: "https://picsum.photos/seed/picsum/400/300",
    content: "This is a sample event description.",
    status: 0,
  },
  {
    user: {
      nickname: "Jane Smith",
      avatar: "/images/avatar2.jpg",
    },
    createdAt: "2023-10-02",
    image: "https://picsum.photos/seed/picsum2/400/300",
    content: "Another event description goes here.",
      status: 1,
  },
  {
    user: {
      nickname: "Alice Johnson",
      avatar: "/images/avatar3.jpg",
    },
    createdAt: "2023-10-03",
    image: "https://picsum.photos/seed/picsum3/400/300",
    content: "Yet another event description.",
      status: 2,
  },
  {
    user: {
      nickname: "Bob Williams",
      avatar: "/images/avatar4.jpg",
    },
    createdAt: "2023-10-04",
    image: "https://picsum.photos/seed/picsum4/400/300",
    content: "Yet another event description.",
      status: 0,
  },
  {
      user: {
      nickname: "Alice Johnson",
      avatar: "/images/avatar3.jpg",
    },
    createdAt: "2023-10-03",
    image: "https://picsum.photos/seed/picsum3/400/300",
    content: "Yet another event description.",
      status: 2,
  },
  {
    user: {
      nickname: "Bob Williams",
      avatar: "/images/avatar4.jpg",
    },
    createdAt: "2023-10-04",
    image: "https://picsum.photos/seed/picsum4/400/300",
    content:"lrem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
      status: 0,
  },
];

export default function Home() {
  return (
    <div className={styles.page}>
      <Navbar />
      <main className={styles.main}>
        <div className={styles.leftSidebar}>
          <Profile />
          <Menu />
        </div>
        <div className={styles.container}>
          <div className={styles.events}>
            {events.map((event, index) => (
              <Event key={index} event={event} />
            ))}
          </div>
        </div>
        <div className={styles.rightSidebar}>
            <Contacts />
            <CreateGroup />
          </div>
      </main>
    </div>
  );
}
