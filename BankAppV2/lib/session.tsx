/**
 * Session Management Module
 *
 * Handles user authentication, registration, and session persistence
 * using React Context API and Expo Secure Store
 */

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { apiRequest } from "./api/client";
import { clearToken, getToken, saveToken } from "./secure-storage";

/**
 * User data structure returned from the API
 */
interface User {
  id: string;
  username: string;
  image?: string | null;
  balance?: number;
}

/**
 * Session context value that provides authentication state and methods
 */
interface SessionContextValue {
  isAuthenticated: boolean;
  user: User | null;
  token: string | null;
  signIn: (params: { username: string; password: string }) => Promise<void>;
  register: (params: { username: string; password: string; image?: string }) => Promise<void>;
  signOut: () => Promise<void>;
  refreshMe: () => Promise<void>;
}

// Create context with undefined default (must be used within provider)
const SessionContext = createContext<SessionContextValue | undefined>(undefined);

/**
 * Session Provider Component
 *
 * Manages user authentication state and provides session methods to the app
 * - Automatically restores session from secure storage on mount
 * - Handles sign in, sign up, and sign out
 * - Refreshes user data when needed
 */
export function SessionProvider({ children }: { children: React.ReactNode }) {
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [initialized, setInitialized] = useState(false);

  // Initialize session on mount - check for existing token
  useEffect(() => {
    async function init() {
      const stored = await getToken();
      if (stored) {
        setToken(stored);
        try {
          // Validate token by fetching user data
          const me = await apiRequest<User>({ path: "/mini-project/api/auth/me" });
          setUser(me);
        } catch {
          // Token is invalid, clear it
          await clearToken();
          setToken(null);
          setUser(null);
        }
      }
      setInitialized(true);
    }
    init();
  }, []);

  /**
   * Sign in with username and password
   * Saves token to secure storage and fetches user data
   */
  async function signIn(params: { username: string; password: string }) {
    // Request auth token from API
    const res = await apiRequest<{ token: string }>({
      path: "/mini-project/api/auth/login",
      method: "POST",
      body: JSON.stringify(params),
      auth: false, // Don't include auth header for login
    });

    // Save token securely
    await saveToken(res.token);
    setToken(res.token);

    // Fetch and set user data
    const me = await apiRequest<User>({ path: "/mini-project/api/auth/me" });
    setUser(me);
  }

  /**
   * Register new user account
   * Automatically signs in after successful registration
   */
  async function register(params: { username: string; password: string; image?: string }) {
    // Create new account
    await apiRequest<{ token?: string }>({
      path: "/mini-project/api/auth/register",
      method: "POST",
      body: JSON.stringify(params),
      auth: false, // Don't include auth header for registration
    });

    // Automatically sign in after registration
    await signIn({ username: params.username, password: params.password });
  }

  /**
   * Sign out current user
   * Clears token from secure storage and resets state
   */
  async function signOut() {
    await clearToken();
    setToken(null);
    setUser(null);
  }

  /**
   * Refresh current user data from API
   * Useful after profile updates or balance changes
   */
  async function refreshMe() {
    if (!token) return;
    const me = await apiRequest<User>({ path: "/mini-project/api/auth/me" });
    setUser(me);
  }

  // Memoize context value to prevent unnecessary re-renders
  const value = useMemo<SessionContextValue>(
    () => ({
      isAuthenticated: Boolean(token),
      user,
      token,
      signIn,
      register,
      signOut,
      refreshMe,
    }),
    [token, user]
  );

  // Don't render children until session is initialized
  if (!initialized) return null;

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

/**
 * Hook to access session context
 *
 * Must be used within SessionProvider
 * @throws Error if used outside SessionProvider
 */
export function useSession(): SessionContextValue {
  const ctx = useContext(SessionContext);
  if (!ctx) throw new Error("useSession must be used within SessionProvider");
  return ctx;
}


