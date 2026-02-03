import React, { useState } from "react";
import "./Login.css";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  // Demo user for local login
  localStorage.setItem(
    "demoUser",
    JSON.stringify({
      username: "samal-1234",
      password: "0987654",
    })
  );

  const handleLogin = (e) => {
    e.preventDefault();

    if (username && password) {
      setMessage("✅ Login successful!");
    } else {
      setMessage("❌ Please enter username and password");
    }
  };

  // Demo Facebook login
  const handleFacebookLogin = () => {
    setMessage("🔵 Logged in with Facebook!");
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h1 className="logo">Instagram</h1>

        <form onSubmit={handleLogin}>
          <input
            type="text"
            placeholder="Phone number, username, or email"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <p className="forgot-password">
            <a href="/forgot-password">Forgotten password?</a>
          </p>

          <button type="submit">Log in</button>
        </form>

        {/* Facebook login button */}
        <div className="facebook-login">
          <button onClick={handleFacebookLogin}>
            Log in with Facebook
          </button>
        </div>

        {message && <p className="message">{message}</p>}
      </div>

      <div className="signup-box">
        <p>
          Don't have an account? <span>Sign up</span>
        </p>
      </div>
    </div>
  );
}

export default Login;
