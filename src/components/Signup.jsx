import React, { useState } from "react";
import "../styles/signup.css";

const Signup = () => {
  const [formData, setFormData] = useState({ firstName: "", lastName: "", email: "", password: "", confirmPassword: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };

  return (
    <>
      <header>
        <div className="logo">BrightRoute</div>
        <nav>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/signup" className="active">Sign-Up</a></li>
            <li><a href="/admin-login">Admin</a></li>
          </ul>
        </nav>
      </header>

      <div className="signup-box">
        <h2>Sign Up</h2>
        <form onSubmit={handleSubmit}>
          <input type="text" name="firstName" placeholder="First Name" value={formData.firstName} onChange={handleChange} required />
          <input type="text" name="lastName" placeholder="Last Name" value={formData.lastName} onChange={handleChange} required />
          <input type="text" name="email" placeholder="Email Address" value={formData.email} onChange={handleChange} required />
          <div className="pwd">
            <input type="password" name="password" placeholder="Password" value={formData.password} onChange={handleChange} required />
            <input type="password" name="confirmPassword" placeholder="Confirm Password" value={formData.confirmPassword} onChange={handleChange} required />
          </div>
          <button type="submit">Create Account</button>
          <p>or <a href="/">Login</a></p>
        </form>
      </div>
    </>
  );
};

export default Signup;
