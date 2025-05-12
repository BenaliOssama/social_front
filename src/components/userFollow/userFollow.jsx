"use client"
import styles from "./userFollow.module.css"
import { useState } from "react"

const UserFollow = ({ is_following, id }) => {
    const [follow, setFollow] = useState(is_following)
    const useFollow = async () => {
        try {
            const response = await fetch(`${process.env.BACKEND_URL}/api/user/follow/?followed=${id}`,{
                credentials: "include"
            })
            if (!response.ok) throw new Error(`response error status ${response.status}`)
            setFollow(follow => !follow)
        console.log(`response status ${response.status}`);
        } catch (error) {
            console.error(error)
        }
    }
    return (
        <>
            <button className={styles.followBtn} onClick={() => useFollow()}>{follow ? "unfollow" : "follow"}</button>
        </>
    );
}

export default UserFollow;