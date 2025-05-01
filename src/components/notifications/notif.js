"use client";

import styles from "./notif.module.css";
import { BiBell } from "react-icons/bi";
import { useEffect, useState } from "react";
import { useWebSocket } from "@/context/wsContext";

export default function Notif() {
  const [count, setCount] = useState(null);

  const ws = useWebSocket();

  //   useEffect(() => {
  //     const socket = new WebSocket("ws://localhost:8080/api/ws");
  //     // Set WebSocket to state
  //     setWs(socket);
  //     console.log(socket);

  //     socket.onopen = () => {
  //       console.log("Connected to WebSocket server.");
  //     };

  //     socket.onerror = (error) => {
  //       console.error("WebSocket Error:", error);
  //     };
  //     socket.onmessage = (event) => {
  //       setCount(count + 1);
  //     };
  //     socket.onclose = () => {
  //       console.log("WebSocket connection closed.");
  //     };

  //     // Cleanup on component unmount
  //     return () => {
  //       socket.close();
  //     };
  //   }, []);
  //   // needs the web socket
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
