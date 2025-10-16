import React, { useState } from "react";
import "../styles/stdhome.css";

const StudentHome = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  const searchCareer = () => {
    if (searchQuery.trim()) alert("Searching for: " + searchQuery);
  };

  return (
    <div>
      <header className="navbar">
        <div className="logo">BrightRoute</div>
        <div className="nav-right">
          <div className="search-box">
            <input type="text" placeholder="Search careers..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
            <button onClick={searchCareer}>🔍</button>
          </div>
          <button className="menu-btn" onClick={toggleSidebar}>☰</button>
        </div>
      </header>

      <aside className={`sidebar ${sidebarOpen ? "active" : ""}`} id="sidebar">
        <button className="close-btn" onClick={toggleSidebar}>×</button>
        <ul>
          <li><a href="#">📊 Dashboard</a></li>
          <li><a href="#">📝 Career Test</a></li>
          <li><a href="#">🚀 Pathways</a></li>
          <li><a href="#">📚 Resources</a></li>
          <li><a href="#">👤 Profile</a></li>
        </ul>
      </aside>

      <main className="content">
        <h1>Welcome Back!</h1>
        <p className="subtext">Your journey to the right career starts here 🚀</p>

        <div className="banner career-test"><div className="overlay"><h2>Take the Career Test</h2><p>Discover careers that match your skills and interests.</p></div></div>
        <div className="banner pathways"><div className="overlay"><h2>Explore Pathways</h2><p>Browse different fields and learn how to get there.</p></div></div>
        <div className="banner resources"><div className="overlay"><h2>Guidance Resources</h2><p>Get tips, guides, and mentorship opportunities.</p></div></div>
        <div className="banner profile"><div className="overlay"><h2>My Profile</h2><p>Track your progress and personalize your journey.</p></div></div>
      </main>
    </div>
  );
};

export default StudentHome;
