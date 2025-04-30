async function getPosts({ limit = 10, offset = 0 }) {
  try {
    const response = await fetch(
      `${process.env.BACKEND_URL}/api/posts?limit=${limit}&offset=${offset}`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
      }
    );

    const text = await response.text();
    if (!text) {
      console.warn('Empty response from server');
      return [];
    }

    const data = JSON.parse(text);
    return data;
  } catch (error) {
    console.error('Error fetching posts:', error);
    return [];
  }
}




async function getPostById(postId) {
  try {
    const response = await fetch(`${process.env.BACKEND_URL}/api/posts/${postId}`, {
      method: 'Post',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching post:', error);
    throw error;
  }
}
async function createPost(postData) {
  try {
    const formData = new FormData();
    formData.append('nickname', postData.nickname);
    formData.append('content', postData.content);
    if (postData.image) {
      formData.append('image', postData.image);
    }
    formData.append('status', postData.status);

    const response = await fetch(`${process.env.BACKEND_URL}/api/post/create`, {
      method: 'POST',
      credentials: 'include',
      body: formData,
    });
    const data = await response.json();
    return {status: response.status, data: data};
  } catch (error) {
    console.error('Error creating post:', error);
    return {status: 500, error: error.message};
  }
}

async function likePost(postId) {
  try {
    const response = await fetch(`${process.env.BACKEND_URL}/api/posts/${postId}/like`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error liking post:', error);
    throw error;
  }
}

export {
  getPosts,
  getPostById,
  createPost,
  likePost,
};