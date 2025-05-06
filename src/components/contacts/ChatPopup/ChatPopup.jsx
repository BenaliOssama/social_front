import React, { useState, useRef, useEffect, useCallback } from "react";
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

  /*________________________fetch more data___________________*/
  const [isFetching, setIsFetching] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  // Throttled fetch more function
  const fetchMore = useCallback(
    throttle(async () => {
      const chatBody = chatBodyRef.current; // Or a ref
      console.log("chat body", chatBodyRef);
      const previousScrollTop = chatBody.scrollTop;
      const previousScrollHeight = chatBody.scrollHeight;
      console.log("chat dimention:", previousScrollHeight, previousScrollTop);

      if (!hasMore || isFetching || messages.length === 0) return;

      setIsFetching(true);
      try {
        const cursor = {
          id: id,
          creation_time: messages[0].created_at,
          last_id: messages[0].from,
          is_group: false,
        };

        const data = await postMessages(cursor);
        if (data && data.length > 0) {
          setMessages((prev) => [...data.reverse(), ...prev]);
          // After state update, adjust scroll position
          requestAnimationFrame(() => {
            chatBody.scrollTop =
              chatBody.scrollHeight - previousScrollHeight + previousScrollTop;
          });
        } else {
          setHasMore(false);
        }
      } catch (err) {
        console.error("Failed to fetch more messages:", err);
      } finally {
        setIsFetching(false);
      }
    }, 300),
    [id, hasMore, isFetching, messages]
  );

  useEffect(() => {
    function handleScroll() {
      if (!chatBodyRef.current || isFetching || !hasMore) return;

      const { scrollTop } = chatBodyRef.current;

      if (scrollTop === 0) {
        fetchMore();
      }
    }

    const chatBody = chatBodyRef.current;
    chatBody?.addEventListener("scroll", handleScroll);

    return () => {
      chatBody?.removeEventListener("scroll", handleScroll);
    };
  }, [fetchMore, isFetching, hasMore]);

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

  useEffect(() => {
    const cursor = {
      id: id,
      is_group: false,
    };
    const fetchMessages = async () => {
      const data = await postMessages(cursor); // or your cursor
      if (data) setMessages(data);
      scrollDown();
    };
    fetchMessages();
  }, []);

  function scrollDown() {
    console.log("scrolling down");
    // scrol down
    if (chatBodyRef.current) {
      chatBodyRef.current.scrollTo({
        top: chatBodyRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }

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
    scrollDown();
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
    scrollDown();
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
