// registerModel.js
const API_URL = "https://story-api.dicoding.dev/v1";

export const RegisterModel = {
  async register(name, email, password) {
    const response = await fetch(`${API_URL}/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });
    return response.json();
  }
};
