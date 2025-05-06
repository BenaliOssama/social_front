'use client';

import { useEffect, useState, use } from "react";
import Image from "next/image";
import styles from "./page.module.css";
import Navbar from "@/components/naveBar/nave";
import Menu from "@/components/menu/menu";
import Contacts from "@/components/contacts/contacs";
import Profile from "@/components/profile/profile";
import CreateGroup from "@/components/createGroup/createGroup";
import { GetGroup } from "@/services/group";

export default function GroupPage({ params }) {
      const { id: groupId } = use(params);
      const [group, setGroup] = useState(null);

      useEffect(() => {
            async function fetchGroup() {
                  try {
                        const fetchedGroup = await GetGroup(groupId);
                        setGroup(fetchedGroup);
                  } catch (error) {
                        console.error("Failed to fetch group:", error);
                  }
            }
            fetchGroup();
      }, [groupId]);

      console.log("group", group);

      return (
            <div className={styles.page}>
                  <Navbar />
                  <main className={styles.main}>
                        <div className={styles.leftSidebar}>
                              <Profile />
                              <Menu />
                        </div>
                        <div className={styles.container}>
                              <div className={styles.GroupHeader} >
                                    <Image src="/default-cover.jpg" className={styles.coverImg} width={1200} height={500} alt="cover" />
                                    {group ? (
                                          <div className={styles.groupInfo}>
                                                <h2>{group.name}</h2>
                                                <p>{group.description}</p>
                                          </div>
                                    ) : (
                                          <p>Loading...</p>
                                    )}
                              </div>
                        </div>
                        <div className={styles.rightSidebar}>
                              <CreateGroup />
                              <Contacts />
                        </div>
                  </main>
            </div>
      );
}