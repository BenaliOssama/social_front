import React from 'react'
import styles from './groupPostsTab.module.css'
import { GetPostsByGroupId } from '@/services/posts'
import { useEffect, useState } from 'react'
import Post from '@/components/post/post'
// import {CreatePost} from '../createPost/createPost'


export default function groupPostsTab({id}) {
      const [posts, setPosts] = useState([]);
      const [loading, setLoading] = useState(false);
      const [hasMore, setHasMore] = useState(true);
    
      const fetchPosts = async () => {
        if (loading || !hasMore) return;
        setLoading(true);
        const body = {
            id: parseInt(id),
        };
        if (posts.length > 0) {
          const lastPost = posts[posts.length - 1];
          body.last_id = lastPost.id;
          body.creation_time = lastPost.created_at;
        }
    
        try {
          const fetchedPosts = await GetPostsByGroupId(body);
          if (!fetchedPosts || fetchedPosts.length === 0) {
            setHasMore(false);
          } else {
            setPosts((prev) => [...prev, ...fetchedPosts]);
          }
        } catch (error) {
          console.error("Error fetching posts:", error);
        } finally {
          setLoading(false);
        }
      };
    
      useEffect(() => {
        fetchPosts();
      }, []);
    
      useEffect(() => {
        let debounceTimer;
    
        const handleScroll = () => {
          clearTimeout(debounceTimer);
          debounceTimer = setTimeout(() => {
            if (
              window.innerHeight + window.scrollY >=
                document.body.offsetHeight - 100 &&
              !loading &&
              hasMore
            ) {
              fetchPosts();
            }
          }, 200);
        };
    
        window.addEventListener("scroll", handleScroll);
        return () => {
          clearTimeout(debounceTimer);
          window.removeEventListener("scroll", handleScroll);
        };
      }, [loading, hasMore, posts]);
  return (
    <div className={styles.groupPostsTab}>
      <div className={styles.posts}>
            {posts && posts.length > 0 ? (
              posts.map((post) => <Post key={post.id} post={post} />)
            ) : (
              <div className={styles.noPosts}>No posts available</div>
            )}
            {loading && (
              <div className={styles.loading}>Loading more posts...</div>
            )}
            {!hasMore && (
              <div className={styles.noMorePosts}>No more posts to load</div>
            )}
          </div>
    </div>
  )
}
