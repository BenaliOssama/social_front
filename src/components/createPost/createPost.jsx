"use client";
import React, { useState, useRef, useEffect } from "react";
import styles from "./createPost.module.css";
import Image from "next/image";
import { BiImage, BiVideo, BiPoll, BiLocationPlus, BiX, BiSearch } from "react-icons/bi";
import { createPost } from "@/services/posts";
const user = {
  nickname: "melfihry",
  avatar: "https://loremfaces.net/96/id/1.jpg",
};

const removePopup = () => {
  const popup = document.querySelector(`.${styles.createPostPopup}`);
  if (popup) {
    popup.classList.remove(styles.active);
    popup.classList.add(styles.hidden);
  }
};

const showPopup = () => {
  const popup = document.querySelector(`.${styles.createPostPopup}`);
  if (popup) {
    popup.classList.remove(styles.hidden);
    popup.classList.add(styles.active);
  }
};

export default function CreatePost() {
  const [imageBase64, setImageBase64] = useState(null);
  const fileInputRef = useRef(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setSelectedFile(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    if (selectedFile) {
      formData.append("image", selectedFile);
    }
    formData.append("nickname", user.nickname);
    formData.append("avatar", user.avatar);
    formData.append("status", form.visibility.value);
    createPost(formData)
      .then((response) => {
        if (response.status === 200) {
          console.log("Post created successfully");
        } else {
          console.error("Error creating post:", response.error);
        }
      })
      .catch((error) => {
        console.error("Error creating post:", error);
      });
    // Reset the form and image preview
    form.reset();
    setSelectedFile(null);
    removePopup();
  };

  return (
    <>
      <div className={styles.createPostContainer}>
        <div className={styles.createPostHeader}>
          {user.avatar && (
            <Image
              className={styles.avatar}
              src={user.avatar}
              alt="Avatar"
              width={40}
              height={40}
            />
          )}
          <form className={styles.createPostForm} onSubmit={handleSubmit}>
            <input
              type="text"
              className={styles.createPostInput}
              placeholder="What's on your mind?"
              onClick={showPopup}
              readOnly
            />
            <button type="submit" className={styles.createPostButton}>
              Create Post
            </button>
          </form>
        </div>
        <div className={styles.createPostFooter}>
          <div className={styles.createPostActions}>
            <button className={styles.createPostActionButton} onClick={() => fileInputRef.current.click()}>
              <BiImage className={styles.createPostIcon} />
            </button>
            <input
              type="file"
              accept="image/*"
              ref={fileInputRef}
              style={{ display: "none" }}
              onChange={handleImageChange}
            />
            <button className={styles.createPostActionButton} disabled>
              <BiVideo className={styles.createPostIcon} />
            </button>
            <button className={styles.createPostActionButton} disabled>
              <BiPoll className={styles.createPostIcon} />
            </button>
            <button className={styles.createPostActionButton} disabled>
              <BiLocationPlus className={styles.createPostIcon} />
            </button>
          </div>
          <select className={styles.createPostSelect}>
            <option value="public">Public</option>
            <option value="friends">Friends</option>
            <option value="private">Custom</option>
          </select>
        </div>
      </div>

      {/* Create Post Popup */}
      <div className={`${styles.createPostPopup} ${styles.hidden}`}>
        <form onSubmit={handleSubmit}>
          <div className={styles.createPosPopuptHeader}>
            <div className={styles.createPostPopupUser}>
              {user.avatar && (
                <Image
                  className={styles.avatar}
                  src={user.avatar}
                  alt={user.nickname}
                  width={40}
                  height={40}
                />
              )}
            </div>
            <div className={styles.createPostPopupUserInfo}>
              <h3>{user.nickname}</h3>
              {/* select post status */}
              {/* -- 0: private, 1: friends, 2: global */}
              <select name="visibility" className={styles.postStatus}>
                <option value="2">Public</option>
                <option value="1">Followers</option>
                <option value="0">Private</option>
              </select>
            </div>
          </div>

          <div className={styles.createPostPopupContent}>
            <textarea
              name="content"
              rows="12"
              cols="50"
              maxLength="1000"
              required
              placeholder="What's on your mind?"
            ></textarea>

            {selectedFile && (
              <div className={styles.imagePreviewContainer}>
                <Image
                  width={50}
                  height={50}
                  src={URL.createObjectURL(selectedFile)}
                  alt="Preview"
                  className={styles.imagePreview}
                  name="image"
                  onClick={() => setSelectedFile(null)}
                />
                <div className={styles.imageName}>
                  {fileInputRef.current?.files[0]?.name}
                </div>
              </div>
            )}

            <div className={styles.createPostPopupActions}>
              <input
                type="file"
                accept="image/*"
                ref={fileInputRef}
                style={{ display: "none" }}
                onChange={handleImageChange}
              />
              <button
                type="button"
                className={styles.createPostPopupButton}
                onClick={() => fileInputRef.current.click()}
              >
                <BiImage className={styles.createPostPopupIcon} />
                Image
              </button>
              <button className={styles.createPostPopupButton} disabled>
                <BiVideo className={styles.createPostPopupIcon} />
                Video
              </button>
              <button className={styles.createPostPopupButton} disabled>
                <BiPoll className={styles.createPostPopupIcon} />
                Poll
              </button>
              <button className={styles.createPostPopupButton} disabled>
                <BiLocationPlus className={styles.createPostPopupIcon} />
                Location
              </button>
            </div>

            <button
              type="submit"
              className={styles.createPostPopupSubmitButton}
            >
              Create Post
            </button>
            <button
              type="button"
              className={styles.createPostPopupCancelButton}
              onClick={removePopup}
            >
              <BiX className={styles.createPostPopupIcon} />
            </button>
          </div>
        </form>
      </div>
    </>
  );
}