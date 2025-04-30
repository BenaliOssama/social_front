"use client";
import React, { useState, useRef } from "react";
import styles from "./createPost.module.css";
import Image from "next/image";
import { BiImage, BiVideo, BiPoll, BiLocationPlus, BiX } from "react-icons/bi";
import { createPost } from "@/services/posts";

const user = {
  nickname: "Jakob Bishop",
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
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setImageBase64(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    const content = formData.get("content");
    const visibility = formData.get("visibility");

    const postData = {
      nickname: user.nickname,
      content,
      visibility,
      image: imageBase64,
    };

    // Example POST request just for testing
    createPost(postData)
      .then((response) => {
        if (response.status === 200) {
          console.log("Post created successfully:", response.data);
        } else {
          console.error("Error creating post:", response.error);
        }
      })
    form.reset();
    setImageBase64(null);
    removePopup();
  };

  return (
    <>
      <div className={styles.createPostContainer}>
        <div className={styles.createPostHeader}>
          <Image
            className={styles.avatar}
            src={user.avatar}
            alt="Avatar"
            width={40}
            height={40}
          />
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
            <button className={styles.createPostActionButton}>
              <BiImage className={styles.createPostIcon} />
            </button>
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
            <option value="private">Private</option>
          </select>
        </div>
      </div>

      {/* Create Post Popup */}
      <div className={`${styles.createPostPopup} ${styles.hidden}`}>
        <form onSubmit={handleSubmit}>
          <div className={styles.createPosPopuptHeader}>
            <div className={styles.createPostPopupUser}>
              <Image
                className={styles.avatar}
                src={user.avatar}
                alt={user.nickname}
                width={40}
                height={40}
              />
            </div>
            <div className={styles.createPostPopupUserInfo}>
              <h3>{user.nickname}</h3>
              <select name="visibility" className={styles.postStatus}>
                <option value="public">Public</option>
                <option value="private">Private</option>
              </select>
            </div>
          </div>

          <div className={styles.createPostPopupContent}>
            <textarea
              name="content"
              rows="12"
              cols="50"
              maxLength="500"
              required
              placeholder="What's on your mind?"
            ></textarea>

            {imageBase64 && (
              <div className={styles.imagePreviewContainer}>
                <Image
                  width={50}
                  height={50}
                  src={imageBase64}
                  alt="Preview"
                  className={styles.imagePreview}
                  onClick={() => setImageBase64(null)}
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
