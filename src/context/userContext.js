// UserContext.js
"use client";

// UserContext.js
import { createContext, useContext, useState, useEffect } from "react";

const UserContext = createContext(null);

export function UserProvider({ children }) {
  const [user, setUser] = useState({
    myID: null,
    myNickname: "",
  });

  useEffect(() => {
    async function fetchUser() {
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
      console.log("fetched user:", data);
      setUser({
        myID: data.id,
        myNickname: data.nickname,
      });
    }

    fetchUser();
  }, []);

  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  return useContext(UserContext);
}
