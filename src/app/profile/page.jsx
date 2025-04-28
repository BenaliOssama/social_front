import NavBar from "@/components/naveBar/nave";
import styles from "./page.module.css"
import Image from "next/image";
import cover from "@/assets/cover.jpg"
import man from "@/assets/man.png"
import woman from "@/assets/woman.png"

const ProfilePage = () => {
    return (
        <>
            <NavBar />
            <main>
                <section className={styles.profileHeader}>
                    <div className={styles.coverBox}>
                        {/* cover */}
                        <Image src={cover} className={styles.coverImg} width={1200} height={400} alt="cover image" /> 
                    </div>
                    <div className={styles.userProfileBox}>
                        {/* prfile img && username */}
                        <Image className={styles.userProfileImg} src={man} width={100} height={100} alt="profile image" />
                        <h3 className={styles.username}>yassine</h3>
                    </div>
                </section>
            </main>
            Hello
        </>
    );
}

export default ProfilePage;