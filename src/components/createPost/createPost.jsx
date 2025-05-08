"use client";
import React, { useState, useRef, useEffect } from "react";
import styles from "./createPost.module.css";
import Image from "next/image";
import { BiImageAdd, BiVideo, BiPoll, BiLocationPlus, BiX } from "react-icons/bi";
import { createPost } from "@/services/posts";
import { useRouter } from "next/navigation";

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
  const fileInputRef = useRef(null);
  const [user, setUser] = useState({});
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [successMessage, setSuccessMessage] = useState("");
  const router = useRouter();


  useEffect(() => {
    const userInfo = JSON.parse(localStorage.getItem("userInfo") || "{}");
    setUser({
      ...userInfo,
      avatar: userInfo.avatar ? `${process.env.MEDIA_URL}${userInfo.avatar}` : "/default-avatar.jpeg",
      nickname: userInfo.nickname || `${userInfo.first} ${userInfo.last}`
    });
  }, []);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
      setImage(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    const content = formData.get("content");
    const status = formData.get("status");

    const postData = {
      nickname: user.nickname,
      content,
      image,
      status,
    };

    createPost(postData).then((response) => {
      const errorForm = document.querySelector("#errorForm");
      if (response.status === 201) {
        form.reset();
        setImage(null);
        setImagePreview(null);
        setSuccessMessage("Post created successfully!");
        setTimeout(() => setSuccessMessage(""), 2000); // Hide after 3 seconds
        setTimeout(() => {
          removePopup();
        }, 1000);
        router.push(`post/${response.data.post_id}`)
        router.refresh();
      } else {
        errorForm.innerHTML = response.error
        setTimeout(() => {
          errorForm.innerHTML = "";
        }, 5000);
      }
    });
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
          <form className={styles.createPostForm} onClick={showPopup}>
            <input
              type="text"
              className={styles.createPostInput}
              placeholder="What's on your mind?"
              readOnly
            />
          </form>
        </div>
        <div className={styles.createPostFooter}>
          <div className={styles.createPostActions}>
            <button
              className={styles.createPostActionButton}
              onClick={() => fileInputRef.current.click()}
            >
              <BiImageAdd className={styles.createPostIcon} />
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

      {/* Popup */}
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
              <select name="status" className={styles.postStatus}>
                <option value="2">Global</option>
                <option value="1">Friends</option>
                <option value="0">Custom</option>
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

            {imagePreview && (
              <div className={styles.imagePreviewContainer}>
                <Image
                  width={100}
                  height={100}
                  src={imagePreview}
                  alt="Preview"
                  className={styles.imagePreview}
                  onClick={() => setImagePreview(null)}
                />
                <div className={styles.imageName}>
                  {fileInputRef.current?.files[0]?.name}
                </div>
              </div>
            )}

            <div className={styles.createPostPopupActions}>
              <button
                type="button"
                className={styles.createPostPopupButton}
                onClick={() => fileInputRef.current.click()}
              >
                <BiImageAdd className={styles.createPostPopupIcon} />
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

            <div className="error" id="errorForm"></div>
            {successMessage && (
              <div className={styles.successMessage}>
                {successMessage}
              </div>
            )}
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
