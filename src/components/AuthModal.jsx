import React, { useState } from "react";
import "./AuthModal.css";

export default function AuthModal({ isOpen, onClose }) {
  const [isLogin, setIsLogin] = useState(true); 
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  if (!isOpen) return null; 

  const handleSubmit = (e) => {
    e.preventDefault();
    let users = JSON.parse(localStorage.getItem("users")) || [];

    if (isLogin) {
      // ----- LOGIN -----
      const user = users.find(u => u.email === email && u.password === password);
      if (user) {
        setMessage(`🎉 Welcome back, ${email}!`);
        localStorage.setItem("currentUser", JSON.stringify(user));
        setTimeout(onClose, 1000);
      } else {
        setMessage("❌ Invalid email or password");
      }
    } else {
      // ----- SIGN UP -----
      const exists = users.some(u => u.email === email);
      if (exists) {
        setMessage("❌ Email already registered");
        return;
      }
      const newUser = { email, password };
      users.push(newUser);
      localStorage.setItem("users", JSON.stringify(users));
      setMessage(`✅ Account created for ${email}!`);
      localStorage.setItem("currentUser", JSON.stringify(newUser));
      setTimeout(onClose, 1000);
    }
  };

  return (
    <div className="auth-modal-overlay" onClick={onClose}>
      <div className="auth-modal" onClick={e => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>✖</button>
        <h2>{isLogin ? "Login" : "Sign Up"}</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />
          <button type="submit">{isLogin ? "Login" : "Sign Up"}</button>
        </form>
        {message && <p className="auth-message">{message}</p>}
        <p className="toggle-link">
          {isLogin ? "Don't have an account?" : "Already have an account?"}
          <span onClick={() => { setIsLogin(!isLogin); setMessage(""); }}>
            {isLogin ? " Sign Up" : " Login"}
          </span>
        </p>
      </div>
    </div>
  );
}

