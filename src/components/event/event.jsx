import React from "react";
import styles from "./event.module.css";
import Image from "next/image";

function Event({ event }) {
  return (
    <div className={styles.event}>
      <div className={styles.eventHeader}>
            <Image 
            src={event.image}
            alt='event image'
            width={400}
            height={250}
            />
        <div className={styles.eventDates}>
        <div className={styles.eventTime}>
            <span className={styles.eventDayName}>THUR</span>
            <span className={styles.eventHour}>12:00</span>
            <span className={styles.eventAmPm}>PM</span>
          </div>
          <div className={styles.eventDate}>
            <span className={styles.eventMonth}>OCT</span>
            <span className={styles.eventDay}>23</span>
          </div>
        </div>
        <div className={styles.eventContent}>
          <div className={styles.eventTitle}>
            <h3>Event Title</h3>
            <span className={styles.eventStatus}>
            {event.status === 0
                ? "Upcoming"
                : event.status === 1
                ? "Ongoing"
                : "Completed"}
            </span>
          </div>
          <div className={styles.eventDescription}>
            <p>{event.content}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Event; // Corrected: Export the component
