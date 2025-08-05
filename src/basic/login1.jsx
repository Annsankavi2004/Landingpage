import { useState } from "react";
import "./LoginRegister.css";

function LoginRegister() {
  const [isLogin, setIsLogin] = useState(true);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [user, setUser] = useState({ name: "", password: "" });
  const [registerData, setRegisterData] = useState({ name: "", password: "", confirm: "" });

  const handleLogin = (e) => {
    e.preventDefault();
    if (user.name === "Ann" && user.password === "123") {
      setIsSubmitted(true);
      setError("");
    } else {
      setError("Invalid login credentials!");
      setIsSubmitted(false);
    }
  };

  const handleRegister = (e) => {
    e.preventDefault();
    if (registerData.name && registerData.password && registerData.confirm) {
      if (registerData.password !== registerData.confirm) {
        setError("Passwords do not match.");
        setSuccess("");
      } else {
        setSuccess("✅ Registered successfully! You can now log in.");
        setError("");
        // Optional: Store in state, localStorage, or backend
        setUser({ name: registerData.name, password: registerData.password });
        setRegisterData({ name: "", password: "", confirm: "" });
        setIsLogin(true);
      }
    } else {
      setError("Please fill all fields.");
      setSuccess("");
    }
  };

  const switchForm = () => {
    setIsLogin(!isLogin);
    setError("");
    setSuccess("");
    setIsSubmitted(false);
  };

  return (
    <fieldset style={{ maxWidth: "400px", margin: "auto", padding: "20px" }}>
      <legend><strong>{isLogin ? "Login Page" : "Register Page"}</strong></legend>

      <h2>Sankavi {isLogin ? "Login" : "Register"}</h2>

      {isSubmitted ? (
        <h3>✅ Welcome, {user.name}! You are logged in.</h3>
      ) : (
        <form onSubmit={isLogin ? handleLogin : handleRegister}>
          <div style={{ marginBottom: "10px" }}>
            <label>Username:</label><br />
            <input
              type="text"
              value={isLogin ? user.name : registerData.name}
              onChange={(e) =>
                isLogin
                  ? setUser({ ...user, name: e.target.value })
                  : setRegisterData({ ...registerData, name: e.target.value })
              }
              required
            />
          </div>

          <div style={{ marginBottom: "10px" }}>
            <label>Password:</label><br />
            <input
              type="password"
              value={isLogin ? user.password : registerData.password}
              onChange={(e) =>
                isLogin
                  ? setUser({ ...user, password: e.target.value })
                  : setRegisterData({ ...registerData, password: e.target.value })
              }
              required
            />
          </div>

          {!isLogin && (
            <div style={{ marginBottom: "10px" }}>
              <label>Confirm Password:</label><br />
              <input
                type="password"
                value={registerData.confirm}
                onChange={(e) =>
                  setRegisterData({ ...registerData, confirm: e.target.value })
                }
                required
              />
            </div>
          )}

          {error && <div style={{ color: "red", marginBottom: "10px" }}>{error}</div>}
          {success && <div style={{ color: "green", marginBottom: "10px" }}>{success}</div>}

          <button type="submit">{isLogin ? "Login" : "Register"}</button>
        </form>
      )}

      <div style={{ marginTop: "15px" }}>
        <button onClick={switchForm}>
          {isLogin ? "Need to register?" : "Back to login"}
        </button>
      </div>
    </fieldset>
  );
}

export default LoginRegister;
