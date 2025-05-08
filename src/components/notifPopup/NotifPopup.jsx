import React, { useState, useRef, useEffect, useCallback } from "react";
import styles from "./NotifPopup.module.css"; // Ensure you create the CSS file and import it
import { throttle } from "@/utils/throttle";

import { useWebSocket } from "@/context/wsContext";
import { useUser } from "@/context/userContext";

import { postMessages } from "@/services/chat";

export const NotifPopup = ({ onClose }) => {
  console.log("notif pop up her");
  const cardRef = useRef(); // create a ref for the card
  const chatBodyRef = useRef(); // Add ref for chat body

  const [message, setMessage] = useState(""); // State for input field
  const [messages, setMessages] = useState([
    { text: "notif1", type: "message" },
    { text: "notif2", type: "event" },
  ]); // Empty initially

  /*___________________________________________________________*/

  useEffect(() => {
    function handleClickAnywhere() {
      if (cardRef.current && !cardRef.current.contains(event.target)) {
        onClose();
      }
    }
    // chatBody?.addEventListener("scroll", handleScroll);
    document.addEventListener("click", handleClickAnywhere);

    return () => {
      // chatBody?.removeEventListener("scroll", handleScroll);
      document.removeEventListener("click", handleClickAnywhere);
    };
  }, []);

  return (
    <div
      className={styles["chat-card"]}
      style={{
        position: "absolute",
        top: 70,
      }}
      ref={cardRef}
    >
      {/* Chat Body */}
      <div className={styles["chat-body"]} ref={chatBodyRef}>
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`${styles.message} ${
              //outgoing  incoming
              styles.incomming
            } 
            }`}
          >
            <p>{msg.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
