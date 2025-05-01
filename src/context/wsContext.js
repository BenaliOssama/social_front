"use client";
// WebSocketContext.js
import { createContext, useContext, useEffect, useState } from "react";

const WebSocketContext = createContext(null);

export function WebSocketProvider({ children }) {
  const [ws, setWs] = useState(null);

  const isLoggedIn = true;

  useEffect(() => {
    if (!isLoggedIn) return;

    const socket = new WebSocket("ws://localhost:8080/api/ws");
    setWs(socket);
    socket.onmessage = (event) => {
      console.log("received:", event.data);
    };

    return () => {
      socket.close();
    };
  }, [isLoggedIn]);

  return (
    <WebSocketContext.Provider value={ws}>{children}</WebSocketContext.Provider>
  );
}

export function useWebSocket() {
  return useContext(WebSocketContext);
}
