import React, { useState, useRef, useEffect } from "react";
import styles from "./ChatPopup.module.css"; // Ensure you create the CSS file and import it
import { throttle } from "@/utils/throttle";

import { useWebSocket } from "@/context/wsContext";
import { useUser } from "@/context/userContext";

import { postMessages } from "@/services/chat";

const ChatCard = ({ id, first, last, status, position, onClose }) => {
  const { user } = useUser();
  const ws = useWebSocket();

  const cardRef = useRef(); // create a ref for the card
  const chatBodyRef = useRef(); // Add ref for chat body

  const [message, setMessage] = useState(""); // State for input field
  const [messages, setMessages] = useState([]); // Empty initially

  useEffect(() => {
    function handleScroll() {
      if (chatBodyRef.current && chatBodyRef.current.scrollTop < 1) {
        console.log("scrolled to top — fetch more");
        // fetchMore();
      }
    }
    function handleClickAnywhere() {
      if (cardRef.current && !cardRef.current.contains(event.target)) {
        onClose();
      }
    }
    const chatBody = chatBodyRef.current;
    chatBody?.addEventListener("scroll", handleScroll);
    document.addEventListener("click", handleClickAnywhere);

    return () => {
      chatBody?.removeEventListener("scroll", handleScroll);
      document.removeEventListener("click", handleClickAnywhere);
    };
  }, []);

  useEffect(() => {
    const cursor = {
      id: id,
      is_group: false,
    };
    const fetchMessages = async () => {
      const data = await postMessages(cursor); // or your cursor
      if (data) setMessages(data);
    };
    fetchMessages();
  }, []);

  // useEffect(() => {
  //   const container = chatBodyRef.current;

  //   const throttledScroll = throttle(() => {
  //     if (container.scrollTop < 1) {
  //       console.log('scrolling up')
  //       const cursor = {
  //         id: id,
  //         creation_time: messages[0].creation_time,
  //         last_id: messages[0].last_id,
  //         is_group: false,
  //       };
  //       const fetchMessages = async () => {
  //         const data = await postMessages(cursor); // or your cursor
  //         if (data) setMessages(data);
  //       };
  //       fetchMessages();
  //     }
  //   }, 300); // call at most once every 300ms

  //   container.addEventListener("scroll", throttledScroll);
  //   return () => container.removeEventListener("scroll", throttledScroll);
  // }, []);

  useEffect(() => {
    if (chatBodyRef.current) {
      chatBodyRef.current.scrollTo({
        top: chatBodyRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages]); // Scroll to bottom whenever messages change

  useEffect(() => {
    if (!ws) return;

    ws.onmessage = (event) => {
      console.log("message arrived:", message);
      try {
        const message = JSON.parse(event.data);
        setMessages((prev) => [...prev, message]);
      } catch (err) {
        console.error("Failed to parse message:", err);
      }
    };
  }, [ws]);

  const handleSend = () => {
    if (message.trim() === "") return; // Do nothing if message is empty
    const pack = {
      to: id,
      text: message,
      created_at: new Date().toISOString(),
    };
    ws.send(JSON.stringify(pack));

    setMessages([
      ...messages,
      {
        created_at: new Date().toISOString(),
        from: user.myID,
        text: message,
        to: id,
      },
    ]);
    setMessage(""); // Clear input field
  };

  return (
    <div
      className={styles["chat-card"]}
      style={{
        position: "absolute",
        top: position.top - 70,
        right: position.right, // `position` could be 'left' or 'right'
      }}
      ref={cardRef}
    >
      {/* Chat Header */}
      <div className={styles["chat-header"]}>
        <div className={styles.h2}>{`${first} ${last}`}</div>
      </div>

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

      {/* Chat Footer */}
      <div className={styles["chat-footer"]}>
        <input
          type="text"
          placeholder="Type your message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className={styles["chat-input"]}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleSend();
            }
          }}
        />
        <button onClick={handleSend} className={styles.sendButton}>
          Send
        </button>
      </div>
    </div>
  );
};

export default ChatCard;
