import React, { useState, useRef, useEffect, useCallback } from "react";
import styles from "./NotifPopup.module.css"; // Ensure you create the CSS file and import it

export const NotifPopup = ({ onClose, notifs }) => {
  // accepted: false
  // event_id: 0
  // group_id: 1
  // id: 0
  // message: "First3 requested to join the group 'my group '"
  // receiver_id: 1
  // sender_id: 3
  // type: 3
  console.log('notif pop up ...', notifs)
  if (!notifs || notifs.length === 0) {
    notifs = [{ text: "no new notifications" }];
  }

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
            <p>{msg.message}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
