import React, { useState } from "react";
import "./AuthSplit.css"; // We'll create this CSS file next

export default function AuthSplit() {
  const [activeTab, setActiveTab] = useState("login");
  const [loginData, setLoginData] = useState({ email: "", password: "" });
  const [signUpData, setSignUpData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleLoginChange = (e) => {
    setLoginData({ ...loginData, [e.target.name]: e.target.value });
  };

  const handleSignUpChange = (e) => {
    setSignUpData({ ...signUpData, [e.target.name]: e.target.value });
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    alert(`Logging in with ${loginData.email}`);
  };

  const handleSignUpSubmit = (e) => {
    e.preventDefault();
    if (signUpData.password !== signUpData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }
    alert(`Signing up ${signUpData.name} with email ${signUpData.email}`);
  };

  return (
    <div className="auth-split-container">
      <div className="left-side">
        <div className="overlay-text">
          <h1>Sankavi's Login Page</h1>
          <p>Welcome to my page!</p>
        </div>
      </div>

      <div className="right-side">
        <div className="form-wrapper">
          <div className="tab-buttons">
            <button
              className={activeTab === "login" ? "active" : ""}
              onClick={() => setActiveTab("login")}
            >
              Login
            </button>
            <button
              className={activeTab === "signup" ? "active" : ""}
              onClick={() => setActiveTab("signup")}
            >
              Sign Up
            </button>
          </div>

          {activeTab === "login" ? (
            <form onSubmit={handleLoginSubmit} className="form" autoComplete="off">
              <h2>Welcome Back!</h2>
              <input
                type="email"
                name="email"
                placeholder="Email address"
                value={loginData.email}
                onChange={handleLoginChange}
                required
              />
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={loginData.password}
                onChange={handleLoginChange}
                required
              />
              <button type="submit" className="submit-btn">Login</button>
            </form>
          ) : (
            <form onSubmit={handleSignUpSubmit} className="form" autoComplete="off">
              <h2>Create Account</h2>
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={signUpData.name}
                onChange={handleSignUpChange}
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Email address"
                value={signUpData.email}
                onChange={handleSignUpChange}
                required
              />
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={signUpData.password}
                onChange={handleSignUpChange}
                required
              />
              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm Password"
                value={signUpData.confirmPassword}
                onChange={handleSignUpChange}
                required
              />
              <button type="submit" className="submit-btn">Sign Up</button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
