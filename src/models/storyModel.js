const API_URL = "https://story-api.dicoding.dev/v1";

export const StoryModel = {
  async getStories(token) {
    if (!token) {
      return { error: true, message: "Harus login untuk melihat cerita" };
    }

    try {
      const res = await fetch(`${API_URL}/stories`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return res.json();
    } catch (err) {
      return { error: true, message: err.message };
    }
  },

  async addStory(formData, token) {
    if (!token) {
      return { error: true, message: "Harus login untuk menambah cerita" };
    }

    try {
      const res = await fetch(`${API_URL}/stories`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });
      return res.json();
    } catch (err) {
      return { error: true, message: err.message };
    }
  },
  async getStoryDetail(id, token) {
  if (!token) {
    return { error: true, message: "Harus login untuk melihat detail cerita" };
  }

  try {
    const res = await fetch(`${API_URL}/stories/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return res.json();
  } catch (err) {
    return { error: true, message: err.message };
  }
}
};
