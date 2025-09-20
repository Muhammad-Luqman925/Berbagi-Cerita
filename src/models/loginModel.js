// loginModel.js
const API_URL = "https://story-api.dicoding.dev/v1";

export const LoginModel = {
  async login(email, password) {
    const response = await fetch(`${API_URL}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    return response.json();
  },

  saveToken(token) {
    localStorage.setItem("token", token);
  },

  getToken() {
    return localStorage.getItem("token");
  },

  clearToken() {
    localStorage.removeItem("token");
  }
};
