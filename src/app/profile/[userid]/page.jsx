import NavBar from "@/components/naveBar/nave";
import styles from "./page.module.css"
import Image from "next/image";
import cover from "@/assets/cover.jpg"
import man from "@/assets/man.png"
import CreatePost from "@/components/createPost/createPost";
import Post from "@/components/post/post";
import UserInfo from "@/components/userInfo/userInfo";
import { getUserInfo, getUserPosts } from "@/services/profile";
import { Suspense } from "react";
import Posts from "@/components/posts/posts";


async function ProfilePage({ params }) {
    const { userid } = await params
    const info = await getUserInfo(userid)
    // let posts;
    // if (info) posts = await getUserPosts(info.id, 10, 1)
    // console.log(await info);
    

    return (
        <>
            <NavBar />
            {info != null ? <main>
                <section className={styles.profileHeaderBox}>
                    <div className={styles.profileHeader}>
                        <div className={styles.coverBox}>
                            {/* cover */}
                            <Image src={cover} className={styles.coverImg} width={1200} height={400} alt="cover" />
                        </div>
                        <div className={styles.userProfileBox}>
                            {/* prfile img && username */}
                            <Image className={styles.userProfileImg} src={info.avatar != null ? `${process.env.MEDIA_URL}/${info.avatar}` : man} width={100} height={100} alt="profile" />
                            <h3 className={styles.username}>{info.first}</h3>
                            <Suspense fallback={<div>Loading...</div>}>
                                <UserInfo className={styles.userInfo} info={info} />
                            </Suspense>
                        </div>
                    </div>
                </section>
                <section className={styles.container}>
                    {userid == 0 ? <CreatePost /> : ""}
                    <br />
                    {/* {await posts ? posts.map((post, index) => (
                        <Post key={index} post={post} />
                    )) : <div className={styles.noPosts} style={{ textAlign: "center" }}>no posts!</div>} */}
                    <Posts body={{id:info.id,last_id:0}} lien={`${process.env.BACKEND_URL}/api/user/posts`} />
                </section>
            </main>: <div className={styles.noPosts} style={{ textAlign: "center" }}>User not found!</div>}
        </>
    );
}

export default ProfilePage;