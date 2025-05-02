import { cookies } from "next/headers";

const getCookie = () => {
  const cookiestore = cookies();
  const cookie = cookiestore.toString();
  return cookie
}

const getUserInfo = async (user_id) => {
  try {
    const cookie = getCookie()
    const response = await fetch(
      `http://localhost:8080/api/user/profile?userid=${user_id}`,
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


const getUserPosts = async (user_id, limit, offset) => {
  try {
    const cookie= getCookie()
    const response = await fetch(`${process.env.BACKEND_URL}/api/user/posts?user_id=${user_id}&limit=${limit}&offset=${offset}`,{
      headers: {
        "Content-Type": "application/json",
        cookie,
      },
      cache: "no-store",
    })
    const data = await response.json()
    return await data
  } catch(err) {
    console.error(err)
  }

}

export { getUserInfo, getUserPosts };
