"use client";

import styles from "./contacs.module.css";
import Image from "next/image";
import { GetContacts } from "@/services/contacts";
import { useState, useEffect, useRef } from "react";

function Contacts({ setId }) {
  const [contacts, setContacts] = useState([]);

  useEffect(() => {
    const fetchContacts = async () => {
      const fetchedContacts = await GetContacts();
      setContacts(fetchedContacts);
    };

    fetchContacts();
  }, []);

  return (
    <div className={styles.contacts}>
      {contacts?.map((contact, i) => (
        <Contact
          key={i}
          id={contact.id}
          first={contact.first}
          last={contact.last}
          nickname={contact.nickname}
          image={contact.avatar}
          status={contact.status}
          setId={setId}
        />
      ))}
    </div>
  );
}

function Contact({ id, first, last, nickname, image, status, setId }) {
  status = "online"
  const contactRef = useRef(null);

  const handleContactClick = (e) => {
    setId(id);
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
    </>
  );
}

export default Contacts;
