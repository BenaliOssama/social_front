import React, { useState, useRef, useEffect, useCallback } from "react";
import styles from "./chatBody.module.css"; // Ensure you create the CSS file and import it

import { throttle } from "@/utils/throttle";

import { useUser } from "@/context/userContext";
import { useWebSocket } from "@/context/wsContext";

import { postMessages } from "@/services/chat";

const ChatBody = ({ id, messages, scroll, chatBodyRef }) => {
  const { user } = useUser();
  const ws = useWebSocket();

  function scrollDown() {
    // scrol down
    setTimeout(() => {
      chatBodyRef.current.scrollTo({
        top: chatBodyRef.current.scrollHeight,
        behavior: "smooth",
      });
    }, 100);
  }
  useEffect(() => {
    console.log("scroll changed -->", scroll);
    scrollDown();
  }, [scroll]);

  return (
    <div className={styles["chat-card"]}>
      {/* Chat Body */}
      <div className={styles["chat-body"]} ref={chatBodyRef}>
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`${styles.message} ${
              //outgoing  incoming
              styles[msg.from == user.myID ? "outgoing" : "incoming"]
            }`}
          >
            <p>{msg.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ChatBody;
