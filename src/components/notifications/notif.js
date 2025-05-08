"use client";

import styles from "./notif.module.css";
import { BiBell } from "react-icons/bi";
import { useEffect, useState } from "react";
import { useWebSocket } from "@/context/wsContext";

export default function Notif() {
  const [count, setCount] = useState(null);
  const ws = useWebSocket();
  useEffect(() => {
    if (!ws) return;

    ws.onmessage = (event) => {
      try {
        const message = JSON.parse(event.data);
        console.log('message arrived:', message)
        setCount(count => (count ?? 0) + 1);
      } catch (err) {
        console.error("Failed to parse message:", err);
      }
    };
  }, [ws]);

  return (
    <button
      className={styles.notificationButton}
      onClick={() => {
        setCount(null);
      }}
    >
      <BiBell className={styles.notificationIcon} />
      <span className={count && styles.notificationCount}>{count}</span>
    </button>
  );
}
