import { cookies } from "next/headers";

const getUserInfo = async (userid) => {
  const cookiestore = cookies();
  const cookie = cookiestore.toString();
  try {
    const response = await fetch(
      `http://localhost:8080/api/user/profile?userid=0`,
      {
        headers: {
          "Content-Type": "application/json",
          cookie,
        },
        cache: "no-store",
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json()
    return await data;
  } catch (err) {
    console.error("Error fetching user info:", err.message);
    return null;
  }
};


const getPosts = async () => {
    
}

export { getUserInfo };
