import { create } from "zustand";
import type { AuthSession } from "../types/auth";
import { loginRequest } from "../services/authService";

const STORAGE_KEY = "taskmanager_session";

// On page load, restore the session if one was saved in this browser tab
function loadSession(): AuthSession | null {
  try {
    const saved = sessionStorage.getItem(STORAGE_KEY);
    return saved ? (JSON.parse(saved) as AuthSession) : null;
  } catch {
    return null; // storage unavailable or corrupted: treat as logged out
  }
}

interface AuthState {
  session: AuthSession | null;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  session: loadSession(),

  login: async (username, password) => {
    const session = await loginRequest(username, password);
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(session));
    } catch {
      // storage unavailable: login still works, but not across refreshes
    }
    set({ session });
  },

  logout: () => {
    try {
      sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // nothing to clear
    }
    set({ session: null });
  },
}));