
import React, { useState, useRef, useEffect } from "react";
import styles from "./ChatPopup.module.css"; // Ensure you create the CSS file and import it
import { useWebSocket } from "@/context/wsContext";

const ChatCard = ({ id, first, last, status, position, onClose }) => {
  const ws = useWebSocket();
  const cardRef = useRef(); // create a ref for the card
  const chatBodyRef = useRef(); // Add ref for chat body

  const [message, setMessage] = useState(""); // State for input field
  const [messages, setMessages] = useState([]); // Empty initially
  // Function to fetch messages from API
  const fetchMessages = async () => {
    try {
      // const response = await fetch(`${process.env.FAKE_URL}/messages`); // Replace with your actual endpoint and parameters
      const response = await fetch(`${process.env.FAKE_URL}/messages`);

      if (!response.ok) {
        throw new Error("Failed to fetch messages");
      }
      const data = await response.json();
      setMessages(data); // Update state with fetched messages
    } catch (error) {
      console.error("Error fetching messages:", error);
    }
  };

  // Fetch messages on component mount
  useEffect(() => {
    fetchMessages();
  }, []); // Empty array ensures this only runs once when the component mounts

  useEffect(() => {
    function handleClickAnywhere() {
      if (cardRef.current && !cardRef.current.contains(event.target)) {
        onClose();
      }
    }

    document.addEventListener("click", handleClickAnywhere);

    return () => {
      document.removeEventListener("click", handleClickAnywhere);
    };
  }, []);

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
      try {
        const message = JSON.parse(event.data);
        setMessages((prev) => [
          ...prev,
          { text: message.text, type: "incoming" }, // adapt to your struct
        ]);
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

    setMessages([...messages, { text: message, type: "outgoing" }]);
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
          <div key={index} className={`${styles.message} ${styles[msg.type]}`}>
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
