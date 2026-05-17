import { createContext, useState } from "react";
import { loginRequest, getMeRequest } from "../api/authApi";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);

  const isAuthenticated = Boolean(token);

  const login = async (credentials) => {
    const loginData = await loginRequest(credentials);
    setToken(loginData.accessToken);

    const currentUser = await getMeRequest(loginData.accessToken);
    setUser(currentUser);

    return currentUser;
  };

  const logout = () => {
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        isAuthenticated,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
