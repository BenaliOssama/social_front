async function getPosts({limit = 10, offset = 0}) {
  try {
    const response = await fetch(`${process.env.BACKEND_URL}/api/posts?limit=${limit}&offset=${offset}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
    });
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching posts:', error);
    throw error;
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
    //  pass data to backend in the format of FormData
    const formData = new FormData();
    for (const key in postData) {
      formData.append(key, postData[key]);
    }
    
    // Send the formData to the backend
    const response = await fetch(`${process.env.BACKEND_URL}/api/post/create`, {
      method: 'POST',
      body: formData,
      credentials: 'include',
    });
    const data = await response.json();
    if (!response.ok) {
      console.error('Error creating post:', data.error);
      throw new Error(data.error || 'Failed to create post');
    }
    return data;
  }catch (error) {
    console.error('Error creating post:', error);
    throw error;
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