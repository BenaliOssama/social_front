'use client';

import React from 'react'
import { useState, useEffect } from 'react';

import styles from './groups.module.css'
import { GetAllGroups } from '@/services/group';
import Link from 'next/link';

export default function groups() {
      const [groups, setGroups] = useState([])

      useEffect(() => {
            const fetchGroups = async () => {
                  const res = await GetAllGroups()
                  setGroups(res)
            }
            fetchGroups()
      }, [])

      return (
            <div className={styles.groups}>
                  <h3>Groups</h3>
                  <div className={styles.groupsList}>
                        {groups?.map((group) => (
                              <Link key={group.id} href={`/group/${group.id}`} className={styles.group}>
                                    {/* <img src={group.cover_image} alt={group.name} /> */}
                                    {group.name}
                              </Link>
                        ))}
                  </div>
            </div>
      )
}
