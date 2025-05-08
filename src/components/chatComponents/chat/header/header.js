import styles from "./header.module.css";
import Image from "next/image";

function Header({ id, nickname, first, last, image, status }) {

  return (
    <div className={styles.header}>
      <div className={styles.headerContainer}>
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
            className={status == "online" ? styles.online : styles.offline}
          ></div>
        </div>
        <div className={styles.info}>
          <h3>{`${first} ${last}`}</h3>
          {/* <span className={styles.nickname}>@nickname</span> */}
          <div className={styles.online} />
        </div>
      </div>
    </div>
  );
}

export default Header;
