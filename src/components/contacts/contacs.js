"use client";

import styles from "./contacs.module.css";
import Image from "next/image";
import ChatPopup from "./ChatPopup/ChatPopup.jsx"; // Import the ChatPopup component
import { GetContacts } from "@/services/contacts";
import { useState, useEffect, useRef } from "react";

function Contacts() {
  const [following, setFollowing] = useState([]);
  const [followers, setFollowers] = useState([]);

  useEffect(() => {
    const fetchContacts = async () => {
      const fetchedContacts = await GetContacts();
      console.log('fetched contacts:', fetchedContacts)
      setFollowing(fetchedContacts.Following);
      setFollowers(fetchedContacts.Followers);
    };

    fetchContacts();
  }, []);

  return (
    <>
      <div className={styles.contacts}>
        <h3>Following</h3>
        <div className={styles.contactsList}>
          {following?.map((contact, i) => (
            <Contact
              key={i}
              id={contact.id}
              first={contact.first}
              last={contact.last}
              nickname={contact.nickname}
              image={contact.avatar}
              status={contact.status}
            />
          ))}
        </div>
      </div>
      <div className={styles.contacts}>
        <h3>Followers</h3>
        <div className={styles.contactsList}>
          {followers?.map((contact, i) => (
            <Contact
              key={i}
              id={contact.id}
              first={contact.first}
              last={contact.last}
              nickname={contact.nickname}
              image={contact.avatar}
              status={contact.status}
            />
          ))}
        </div>
      </div>
    </>
  );
}

function Contact({ id, first, last, nickname, image, status }) {
  status = "online"
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatPosition, setChatPosition] = useState(null);
  const contactRef = useRef(null);

  const handleContactClick = (e) => {
    if (contactRef.current) {
      const rect = contactRef.current.getBoundingClientRect();
      const popupHeight = 285; // Example height (if needed)

      let top = rect.top;
      let right = window.innerWidth - rect.left + 10;

      // Optional: adjust top if popup goes off bottom
      if (top + popupHeight > window.innerHeight) {
        top = window.innerHeight - popupHeight;
        if (top < 0) top = 0; // Don't go above the screen
      }

      setChatPosition({ top, right });
    }
    setIsChatOpen(true);
  };

  const handleCloseChat = () => {
    setIsChatOpen(false);
  };

  return (
    <>
      {/* Contact Item */}
      <div
        className={styles.contact}
        onClick={handleContactClick}
        ref={contactRef}
      >
        <div className={styles.profilePic}>
          <Image
            src={`${process.env.BACKEND_URL}/api/pictures/${image}`}
            width={50}
            height={50}
            alt={nickname}
            className={styles.profileImage}
          />
          {/* Status indicator */}
          <div
            className={status === "online" ? styles.online : styles.offline}
          ></div>
        </div>
        <div className={styles.info}>
          <p>{`${first} ${last}`}</p>
        </div>
      </div>

      {/* Chat Popup */}
      {isChatOpen && chatPosition && (
        <ChatPopup
          id={id}
          first={first}
          last={last}
          status={status}
          position={chatPosition} // Pass the dynamic position
          onClose={handleCloseChat} // Close function
        />
      )}
    </>
  );
}

export default Contacts;
