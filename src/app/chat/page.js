"use client";

import styles from "./chat.module.css";
import Profile from "@/components/chatComponents/profile/profile";
import Contacts from "@/components/chatComponents/contacts/contacs";
import Chat from "@/components/chatComponents/chat/chat";
import { useState } from "react";
import Navbar from "@/components/naveBar/nave";

export default function ChatPage() {
  const [id, setId] = useState(null);
  return (
    <div className={styles.chatPage}>
      <Navbar />
      <div className={styles.container}>
        <Side setId={setId} />
        <Main id={id} />
      </div>
    </div>
  );
}

function Side({ setId }) {
  return (
    <div className={styles.side}>
      <Profile />
      <Contacts setId={setId} />
    </div>
  );
}

function Main({ id }) {
  return (
    <div className={styles.main}>
      {!id && <div className={styles.search}>Search</div>}
      {id && <Chat id={id} />}
    </div>
  );
}
