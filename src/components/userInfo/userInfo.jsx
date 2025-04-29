"use client"
import styles from "./userInfo.module.css"
import Image from "next/image";
import man from "@/assets/man.png"
import { FaWindowClose } from "react-icons/fa";
import { useState } from "react";
import Link from "next/link";

const data = {
    id: 1,
    avatar: man,
    email: "yrahhaou@gmail.com",
    nickname: "yrahhaou",
    firstName: "yassine",
    lastName: "rahhaoui",
    dateOfBirth: "12-06-1992",
    aboutMe: "i'm a talent in zone01oujda"
}

const UserInfo = () => {
    const [show,setShow] = useState(false)

    return (
        <>
            <button className={styles.showBtn} onClick={()=> setShow(true)}>Show Info</button>
            <article className={styles.card} style={{
                width: show ? '600px' : '0',
                height: show ? '440px' : '0',
                padding: show ? '20px' : '0',
            }}>
                <div className={styles.card_header}>
                    {/* avatar && first_name && last_name */}
                    <FaWindowClose className={styles.closeBtn} onClick={()=> setShow(false)} />
                    <Image className={styles.avatar} src={data.avatar} width={100} height={100} alt="avatar image" />
                    <h5 className={styles.fullName}>{`${data.firstName} ${data.lastName}`}</h5>
                </div>
                <div className={styles.cardBody}>
                    {/* following, followers */}
                    <div className={styles.friends}>
                        <Link href={'/'} className={styles.friends_link}>100 Following</Link>
                        <Link href={'/'} className={styles.friends_link}>50 Followers</Link>
                    </div>
                    <br />
                    {/* nickname, date of birth, email, about me */}
                    <p className={styles.text}><b>Nickname:</b> {data.nickname}</p>
                    <p className={styles.text}><b>Email:</b> {data.email}</p>
                    <p className={styles.text}><b>Date of birth:</b> {data.dateOfBirth}</p>
                    <p className={styles.text}><b>About me:</b> {data.aboutMe}</p>
                </div>
            </article>
        </>
    );
}

export default UserInfo;