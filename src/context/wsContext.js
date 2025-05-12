"use client";
import { IsAuth } from "@/services/auth";
import { createContext, useContext, useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const WebSocketContext = createContext(null);

export function WebSocketProvider({ children }) {
  const [ws, setWs] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (pathname.startsWith("/login") || pathname.startsWith("/register")) {
      return;
    }

    async function checkAuth() {
      const auth = await IsAuth();
      if (auth.status === 200) {
        setIsLoggedIn(true);
      }
    }
    checkAuth();
  }, [pathname]);

  useEffect(() => {
    if (!isLoggedIn) return;

    const socket = new WebSocket("ws://localhost:8080/api/ws");
    setWs(socket);

    return () => {
      socket.close();
    };
  }, [pathname, isLoggedIn]);

  return <WebSocketContext.Provider value={ws}>{children}</WebSocketContext.Provider>;
}

export function useWebSocket() {
  return useContext(WebSocketContext);
}
