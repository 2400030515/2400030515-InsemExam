import React, { useState } from "react";
import "../styles/Login.css"; 

const AdminLogin = () => {
  const [formData, setFormData] = useState({ username: "", adminNumber: "", password: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Admin Login Attempt:\nUsername: ${formData.username}\nAdmin Number: ${formData.adminNumber}`);
  };

  return (
    <div className="login-page">
      <header>
        <div className="logo">BrightRoute</div>
        <nav>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/signup">Sign-Up</a></li>
            <li><a href="/admin-login" className="active">Admin</a></li>
          </ul>
        </nav>
      </header>

      <div className="login-box">
        <h2>Admin Login</h2>
        <form onSubmit={handleSubmit}>
          <input type="text" name="username" placeholder="Username" value={formData.username} onChange={handleChange} required />
          <input type="text" name="adminNumber" placeholder="Admin Number" value={formData.adminNumber} onChange={handleChange} required />
          <input type="password" name="password" placeholder="Password" value={formData.password} onChange={handleChange} required />
          <button type="submit">Log in</button>
          <p>or <a href="/">User Login</a></p>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;
