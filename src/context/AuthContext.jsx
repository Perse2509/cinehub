import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("cinehub_user")) || null
  );

  const signup = (email, password) => {
    const users = JSON.parse(localStorage.getItem("cinehub_users")) || [];

    if (users.find((u) => u.email === email)) return false;

    const newUser = { email, password };
    users.push(newUser);

    localStorage.setItem("cinehub_users", JSON.stringify(users));
    localStorage.setItem("cinehub_user", JSON.stringify(newUser));
    setUser(newUser);
    return true;
  };

  const login = (email, password) => {
    const users = JSON.parse(localStorage.getItem("cinehub_users")) || [];
    const found = users.find(
      (u) => u.email === email && u.password === password
    );

    if (!found) return false;

    localStorage.setItem("cinehub_user", JSON.stringify(found));
    setUser(found);
    return true;
  };

  const logout = () => {
    localStorage.removeItem("cinehub_user");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);


