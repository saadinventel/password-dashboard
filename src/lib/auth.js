// src/lib/auth.js
// Authentication Agent — auth logic module

var AUTH_KEY = "dashboard_auth_token";
var ROLE_KEY = "dashboard_user_role";
var AUTH_TOKEN_VALUE = "authenticated_7x9k2m";

const PASSWORDS = {
  user: "dashboard123",
  admin: "admin123"
};

var Auth = {
  /**
   * Check if the user is currently authenticated
   */
  isAuthenticated() {
    try {
      return localStorage.getItem(AUTH_KEY) === AUTH_TOKEN_VALUE;
    } catch (e) {
      return false;
    }
  },

  /**
   * Check if the logged-in user is an admin
   */
  isAdmin() {
    try {
      return this.isAuthenticated() && localStorage.getItem(ROLE_KEY) === "admin";
    } catch (e) {
      return false;
    }
  },

  /**
   * Attempt login with given password
   */
  login(password) {
    if (!password || password.trim() === "") {
      return { success: false, message: "Password cannot be empty." };
    }

    let role = null;
    if (password === PASSWORDS.admin) role = "admin";
    else if (password === PASSWORDS.user) role = "user";

    if (role) {
      try {
        localStorage.setItem(AUTH_KEY, AUTH_TOKEN_VALUE);
        localStorage.setItem(ROLE_KEY, role);
        return { 
          success: true, 
          message: `Login successful! Welcome ${role === 'admin' ? 'Admin' : 'back'}.`,
          role: role
        };
      } catch (e) {
        return { success: false, message: "Storage error. Please enable cookies/localStorage." };
      }
    }
    return { success: false, message: "Incorrect password. Please try again." };
  },

  /**
   * Log out the current user
   */
  logout() {
    try {
      localStorage.removeItem(AUTH_KEY);
      localStorage.removeItem(ROLE_KEY);
    } catch (e) {
      // silently fail
    }
  }
};

window.Auth = Auth;
