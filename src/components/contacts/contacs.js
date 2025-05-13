"use client";

import styles from "./contacs.module.css";
import Image from "next/image";
import ChatPopup from "./ChatPopup/ChatPopup.jsx"; // Import the ChatPopup component
import { GetContacts } from "@/services/contacts";
import { useState, useEffect, useRef } from "react";

function Contacts() {
  const [contacts, setContacts] = useState([]);

  useEffect(() => {
    const fetchContacts = async () => {
      const contacts = await GetContacts();
      console.log('fetched contacts:', contacts)
      setContacts(contacts)
    };

    fetchContacts();
  }, []);

  return (
    <div className={styles.contacts}>
      <h3>Contacts</h3>
      <div className={styles.contactsList}>
        {contacts?.map((contact, i) => (
          <Contact
            key={i}
            id={contact.id}
            first={contact.first_name}
            last={contact.last_name}
            image={contact.avatar}
            status={contact.online}
            groupName={contact.group_name}
          />
        ))}
      </div>
    </div>
  );
}

function Contact({ id, first, last, image, status, groupName }) {
  console.log('status ------------->', status)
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
  let defaultPic = ""
  if (image) {
    defaultPic = `${process.env.BACKEND_URL}/api/pictures/${image}`
  } else if (first) {
    defaultPic = "/default-avatar.jpg"
  } else if (groupName) {
    defaultPic = "/default-group.jpg"
  }
  let name = ""
  let isGroup = false
  if (first && last) {
    name = `${first} ${last}`
  } else if (groupName) {
    name = groupName
  }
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
            src={defaultPic}
            width={50}
            height={50}
            alt={"avatar"}
            className={styles.profileImage}
          />
          {/* Status indicator */}
          <div
            className={status === true ? styles.online : styles.offline}
          ></div>
        </div>
        <div className={styles.info}>
          <p>{name}</p>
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
          isGroup={isGroup}
        />
      )}
    </>
  );
}

export default Contacts;
