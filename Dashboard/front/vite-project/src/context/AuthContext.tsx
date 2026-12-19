
import { useEffect, useState, type ReactNode } from "react";

import {
  loginRequest,
  registerRequest,
  getMe,
  type ApiUser
} from "../api/authApi";

import {
  AuthContext,
  type User,
  type AuthContextValue
} from "./AuthContextDefinition";

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // Restore authentication state after page refresh.
  useEffect(() => {
    const initializeAuth = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const currentUser: ApiUser = await getMe();

        setUser({
          id: currentUser.id,
          email: currentUser.email,
          role: currentUser.role
        });
      } catch (error) {
        console.error("Failed to restore authentication", error);

        localStorage.removeItem("token");
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    void initializeAuth();
  }, []);

  // Authenticate user and store JWT.
  const login = async (
      email: string,
      password: string
  ): Promise<void> => {
    setLoading(true);

    try {
      const response = await loginRequest(email, password);

      localStorage.setItem("token", response.token);

      setUser({
        id: response.user.id,
        email: response.user.email,
        role: response.user.role
      });
    } finally {
      setLoading(false);
    }
  };

  // Register a new user and authenticate automatically.
  const register = async (
      email: string,
      password: string
  ): Promise<void> => {
    setLoading(true);

    try {
      await registerRequest(email, password);

      const response = await loginRequest(email, password);

      localStorage.setItem("token", response.token);

      setUser({
        id: response.user.id,
        email: response.user.email,
        role: response.user.role
      });
    } finally {
      setLoading(false);
    }
  };

  // Clear authentication state.
  const logout = (): void => {
    localStorage.removeItem("token");
    setUser(null);
  };

  const contextValue: AuthContextValue = {
    user,
    isAuthenticated: user !== null,
    loading,
    login,
    register,
    logout
  };

  return (
      <AuthContext.Provider value={contextValue}>
        {children}
      </AuthContext.Provider>
  );
}
