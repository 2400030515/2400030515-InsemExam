import React, { useState } from "react";
import "../styles/Login.css";

const Login1 = () => {
  const [formData, setFormData] = useState({ username: "", password: "", remember: false });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Logging in with: ${formData.username}`);
  };

  return (
    <div className="login-page">
      <header>
        <div className="logo">BrightRoute</div>
        <nav>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/signup">Sign-Up</a></li>
            <li><a href="/admin-login">Admin</a></li>
          </ul>
        </nav>
      </header>

      <div className="login-box">
        <h2>Log in</h2>
        <form onSubmit={handleSubmit}>
          <input type="text" name="username" placeholder="Username" value={formData.username} onChange={handleChange} required />
          <input type="password" name="password" placeholder="Password" value={formData.password} onChange={handleChange} required />

          <div className="options">
            <label>
              <input type="checkbox" name="remember" checked={formData.remember} onChange={handleChange} /> Remember Me
            </label>
            <a href="#">Forgot Password?</a>
          </div>

          <button type="submit">Log in</button>
          <p>or <a href="/admin-login">Admin Login</a></p>
        </form>
      </div>
    </div>
  );
};

export default Login1;
