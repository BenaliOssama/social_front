import NavBar from "@/components/naveBar/nave";
import styles from "./page.module.css"
import Image from "next/image";
import cover from "@/assets/cover.jpg"
import man from "@/assets/man.png"
import CreatePost from "@/components/createPost/createPost";
import Post from "@/components/post/post";
import UserInfo from "@/components/userInfo/userInfo";
import { getUserInfo } from "@/services/profile";
import { Suspense } from "react";

const posts = [
    {
        user: {
            nickname: 'Jakob Bishop',
            avatar: 'https://loremfaces.net/96/id/1.jpg',
        },
        createdAt: 'April 24, 2025 at 9:30 AM',
        content: "Exploring new UI trends with this 3D-inspired layout. What do you think?",
        title: '3D UI Concept',
        image: 'https://picsum.photos/id/1015/300/200',
    },
    {
        user: {
            nickname: 'Jakob Bishop',
            avatar: 'https://loremfaces.net/96/id/1.jpg',
        },
        createdAt: 'April 24, 2025 at 9:30 AM',
        content: "Exploring new UI trends with this 3D-inspired layout. What do you think?",
        title: '3D UI Concept',
        image: 'https://picsum.photos/id/1015/300/200',
    }
];

async function ProfilePage({ params }) {
    const { userid } = await params
    const info = await getUserInfo(userid)

    return (
        <>
            <NavBar />
            <main>
                <section className={styles.profileHeaderBox}>
                    <div className={styles.profileHeader}>
                        <div className={styles.coverBox}>
                            {/* cover */}
                            <Image src={cover} className={styles.coverImg} width={1200} height={400} alt="cover image" />
                        </div>
                        <div className={styles.userProfileBox}>
                            {/* prfile img && username */}
                            <Image className={styles.userProfileImg} src={man} width={100} height={100} alt="profile image" />
                            <h3 className={styles.username}>yassine</h3>
                            <Suspense fallback={<div>Loading...</div>}>
                                <UserInfo className={styles.userInfo} info={info} />
                            </Suspense>
                        </div>
                    </div>
                </section>
                <section className={styles.container}>
                    <CreatePost />
                    <br />
                    {posts.map((post, index) => (
                        <Post key={index} post={post} />
                    ))}
                </section>
            </main>
        </>
    );
}

export default ProfilePage;