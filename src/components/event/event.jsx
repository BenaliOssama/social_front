import React from "react";
import styles from "./event.module.css";
import Image from "next/image";

function Event({ event }) {
  console.log("event", event);
  const eventDate = new Date(event.date);

  const dayName = eventDate.toLocaleDateString("en-US", { weekday: "short" }).toUpperCase();
  const month = eventDate.toLocaleDateString("en-US", { month: "short" }).toUpperCase();
  const day = eventDate.getDate();
  const hour = eventDate.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
  const [eventHour, ampm] = hour.split(" ");
  const imageSrc = `${process.env.MEDIA_URL}${event.image}` ||  "/default-event.jpeg";

  const now = new Date();
  let status = "Upcoming";
  if (now > eventDate) {
    status = "Completed";
  } else if (
    now.toDateString() === eventDate.toDateString() &&
    now.getHours() === eventDate.getHours()
  ) {
    status = "Ongoing";
  }

  return (
    <div className={styles.event}>
      <div className={styles.eventHeader}>
        <Image
          src={imageSrc} // optional fallback
          alt="event image"
          width={400}
          height={250}
          className={styles.eventImage}
        />
        <div className={styles.eventDates}>
          <div className={styles.eventTime}>
            <span className={styles.eventDayName}>{dayName}</span>
            <span className={styles.eventHour}>{eventHour}</span>
            <span className={styles.eventAmPm}>{ampm}</span>
          </div>
          <div className={styles.eventDate}>
            <span className={styles.eventMonth}>{month}</span>
            <span className={styles.eventDay}>{day}</span>
          </div>
        </div>
      </div>
      <div className={styles.eventContent}>
        <div className={styles.eventTitle}>
          <h3>{event.title}</h3>
          <span className={styles.eventStatus}>{status}</span>
        </div>
        <div className={styles.eventDescription}>
          <p>{event.description}</p>
        </div>
      </div>
    </div>
  );
}

export default Event;
