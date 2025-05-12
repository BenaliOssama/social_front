import React, { useState, useRef, useEffect, useCallback } from "react";
import styles from "./NotifPopup.module.css"; // Ensure you create the CSS file and import it

export const NotifPopup = ({ onClose, notifs }) => {
  if (!notifs || notifs.length === 0) {
    notifs = [{ text: "no new notifications" }];
  }

  console.log("notif pop up her", notifs);
  const cardRef = useRef(); // create a ref for the card
  const chatBodyRef = useRef(); // Add ref for chat body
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
        {notifs.map((msg, index) => (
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
