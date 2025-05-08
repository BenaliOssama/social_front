"use client";

import styles from "./notif.module.css";
import { BiBell } from "react-icons/bi";
import { useEffect, useState } from "react";
import { useWebSocket } from "@/context/wsContext";

export default function Notif() {
  const [count, setCount] = useState(null);
  const ws = useWebSocket();

  const notificationSound = typeof window !== "undefined"
    ? new Audio("/sounds/notif.wav")
    : null;

  useEffect(() => {
    if (!ws) return;

    const handleMessage = (event) => {
      try {
        const message = JSON.parse(event.data);
        console.log('message arrived at notif:', message);
        setCount(count => (count ?? 0) + 1);

        if (notificationSound) {
          notificationSound.pause();
          notificationSound.currentTime = 0;
          notificationSound.play().catch((err) =>
            console.error("Failed to play sound:", err)
          );
        }
      } catch (err) {
        console.error("Failed to parse message:", err);
      }
    };

    ws.addEventListener("message", handleMessage);

    return () => {
      ws.removeEventListener("message", handleMessage);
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
