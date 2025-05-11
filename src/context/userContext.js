// UserContext.js
"use client";

// UserContext.js
import { createContext, useContext, useState, useEffect } from "react";
import { checkLogin } from "@/services/auth"

const UserContext = createContext(null);


export function UserProvider({ children }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const [user, setUser] = useState({
    myID: null,
    myNickname: "",
  });

  useEffect(() => {
    checkLogin().then(setIsLoggedIn);
  }, []);

  useEffect(() => {
    async function fetchUser() {
      if (!isLoggedIn) return;
      const res = await fetch(
        `${process.env.BACKEND_URL}/api/user/profile?userid=0`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
        }
      );
      const data = await res.json();
      setUser({
        myID: data.id,
        myNickname: data.nickname,
      });
    }

    fetchUser();
  }, [isLoggedIn]);

  return (
    <UserContext.Provider value={{ user, setUser, isLoggedIn, setIsLoggedIn }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  return useContext(UserContext);
}
