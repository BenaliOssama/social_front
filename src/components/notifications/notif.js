"use client";

import styles from "./notif.module.css";
import { BiBell } from "react-icons/bi";
import { useEffect, useState } from "react";
import { useWebSocket } from "@/context/wsContext";
import { NotifPopup } from "@/components/notifPopup/NotifPopup"
import { useRef } from "react"

export default function Notif() {
  const ws = useWebSocket();

  const [count, setCount] = useState(null);
  const [chatPosition, setChatPosition] = useState(null);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const contactRef = useRef(null);

  const handleClick = (e) => {
    console.log('bill clicked')
    if (contactRef.current) {
      const rect = contactRef.current.getBoundingClientRect();
      const popupHeight = 285; // Example height (if needed)

      let top = rect.top;
      let right = window.innerWidth - rect.left + 10;

      // Optional: adjust top if popup goes off bottom
      if (top + popupHeight > window.innerHeight) {
        top = window.innerHeight - popupHeight;
        if (top < 0) top = 0; // Don't go above the screen
      }

      setChatPosition({ top, right });
    }
    setIsNotifOpen(true);
  };
  const handleCloseNotif = () => {
    setIsNotifOpen(false);
  };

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
    <>
      <button
        className={styles.notificationButton}
        onClick={() => {
          handleClick();
          setCount(null);
        }}
      >
        <BiBell className={styles.notificationIcon} />
        <span className={count && styles.notificationCount}>{count}</span>
      </button >
      {/* nitif Popup */}
      {
        isNotifOpen && (
          <NotifPopup
            onClose={handleCloseNotif} // Close function
            onClick={handleClick}
          />
        )
      }
    </>
  );
}
