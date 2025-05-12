"use client";
import { IsAuth } from "@/services/auth";
import { createContext, useContext, useEffect, useState } from "react";

const WebSocketContext = createContext(null);

export function WebSocketProvider({ children }) {
  const [ws, setWs] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  
  useEffect(() => {
    async function checkAuth() {
      const auth = await IsAuth()
      if (auth.status === 200) {
        setIsLoggedIn(true);
      }
    }
    checkAuth();
  }, []);

  useEffect(() => {
    if (!isLoggedIn) return;

    const socket = new WebSocket("ws://localhost:8080/api/ws");
    setWs(socket);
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
