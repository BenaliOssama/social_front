"use client";

import styles from "./notif.module.css";
import { BiBell } from "react-icons/bi";
import { useEffect, useState } from "react";
import { useWebSocket } from "@/context/wsContext";

export default function Notif() {
  const [count, setCount] = useState(null);

  const ws = useWebSocket();

  return (
    <button
      className={styles.notificationButton}
      onClick={() => {
        setCount(count + 1);
        ws.send("notification clicked");
      }}
    >
      <BiBell className={styles.notificationIcon} />
      <span className={count && styles.notificationCount}>{count}</span>
    </button>
  );
}
