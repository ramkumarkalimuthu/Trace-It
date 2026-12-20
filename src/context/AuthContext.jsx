import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("traceit-user");
    return saved ? JSON.parse(saved) : null;
  });

  function login(username, password) {
    const nextUser = {
      username,
      name: username,
      email: `${username}@gmail.com`,
      phone: "",
      location: "",
      about: "",
      memberSince: "20 Dec 2026"
    };
    localStorage.setItem("traceit-user", JSON.stringify(nextUser));
    setUser(nextUser);
  }

  function register(username, password) {
    login(username, password);
  }

  function updateProfile(profile) {
    const nextUser = { ...user, ...profile };
    localStorage.setItem("traceit-user", JSON.stringify(nextUser));
    setUser(nextUser);
  }

  function logout() {
    localStorage.removeItem("traceit-user");
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, login, register, updateProfile, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}