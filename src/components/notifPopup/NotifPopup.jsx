import React, { useState, useRef, useEffect, useCallback } from "react";
import styles from "./NotifPopup.module.css"; // Ensure you create the CSS file and import it
import Link from "next/navigation"
import { InvitationResponse } from "@/services/group"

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
          <Choose key={index} msg={msg} />
        ))}
      </div>
    </div>
  );
};

// types helpers

// const (
// 		//type of notification
// 		FollowingNotification = iota
// 		EventNotification 
// 		GroupInvitationNotification 
// 		GroupParticipationNotification 
// )

// type Notification struct {
// 	Id int `json:"id"`
// 	Type int `json:"type"`
// 	GroupId int `json:"group_id"`
// 	SenderId int `json:"sender_id"`
// 	ReceiverID int `json:"receiver_id"`
// 	EventID int `json:"event_id"`
// 	Message string `json:"message"`
// 	Accepted bool `json:"accepted"`
// }

function Choose({ index, msg }) {
  if (msg.type == 0) {
    return <Follow key={index} msg={msg} />
  } else if (msg.type == 1) {
    return (<Event key={index} msg={msg} />)
  } else if (msg.type = 2) {
    return <Group key={index} msg={msg} />
  } else if (msg.type = 3) {
    return <GroupInv key={index} msg={msg} />
  }
}

function Follow({ msg }) {
  return (
    <div
      className={`${styles.message} ${
        //outgoing  incoming
        styles.incomming
        } 
            }`}
    >
      <p>{msg.message}</p>
    </div>
  );
}
function Event({ msg }) {
  return (
    <div
      className={`${styles.message} ${
        //outgoing  incoming
        styles.incomming
        } 
            `}
    >
      <p>{msg.message}</p>
    </div>
  );
}

function Group({ msg }) {
  const acceptInvitation = async (status) => {
    try {
      await InvitationResponse({
        id: msg.id,
        type: 2,
        group_id: msg.group_id,
        sunder_id: msg.sunder_id,
        accepted: status,
      });
      console.log("Notification replied");
    } catch (error) {
      console.error("Error replying to invitation:", error);
    }
  };

  return (
    <div
      className={`${styles.message} ${styles.incoming}`}
    >
      <p>{msg.message}</p>
      <button
        className={styles.acceptInvitation}
        onClick={() => acceptInvitation(true)}
      >
        Accept
      </button>
      <button
        className={styles.ignoreInvitation}
        onClick={() => acceptInvitation(false)}
      >
        Ignore
      </button>
    </div>
  );
}

function GroupInv({ msg }) {
  const acceptInvitation = async (status) => {
    // Call the API when the user accepts or rejects
    try {
      await InvitationResponse({
        id: msg.id,
        type: 2,
        group_id: msg.group_id,
        sunder_id: msg.sunder_id,
        accepted: status,
      });
      console.log("Notification replied");
    } catch (error) {
      console.error("Error replying to invitation:", error);
    }
  };

  return (
    <div
      className={`${styles.message} ${styles.incoming}`}
    >
      <p>{msg.message}</p>
      <button
        className={styles.acceptInvitation}
        onClick={() => acceptInvitation(true)} // Pass true to accept
      >
        Accept
      </button>
      <button
        className={styles.ignoreInvitation}
        onClick={() => acceptInvitation(false)} // Pass false to reject
      >
        Ignore
      </button>
    </div>
  );
}
