import React from "react";
import "./Profile.css";

const ProfilePage = () => {
  return (
    <div className="resume-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <img src="/photo.jpg" alt="Profile" className="resume-photo" />
        <h1 className="resume-name">Sakshi Patil</h1>
        <p className="resume-role">Computer Science Engineer | Web Developer</p>

        <div className="contact-info">
          <p>Email: sakshipatil@example.com</p>
          <p>Location: Kolhapur, Maharashtra</p>
          <p>Phone: +91 9876543210</p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="resume-main">
        <section className="resume-section">
          <h2>About</h2>
          <p>
            Passionate about building software solutions with a strong foundation
            in Java, Python, HTML and CSS. Enjoy problem solving, collaborating
            with teams and learning new technologies.
          </p>
        </section>

        <section className="resume-section">
          <h2>Skills</h2>
          <ul>
            <li>Java</li>
            <li>Python</li>
            <li>HTML & CSS</li>
            <li>React</li>
            <li>MySQL</li>
          </ul>
        </section>

        <section className="resume-section">
          <h2>Projects</h2>
          <div className="project">
            <strong>Blood Bank Management System</strong>
            <p>Platform to manage donors, requests and blood stock.</p>
          </div>

          <div className="project">
            <strong>Salary Management System</strong>
            <p>Automates salary calculation and record keeping.</p>
          </div>

          <div className="project">
            <strong>E-Learning Hub</strong>
            <p>Centralized learning platform for students.</p>
          </div>
        </section>

        <section className="resume-section">
          <h2>Education</h2>
          <p>D.Y. Patil College of Engineering & Technology</p>
          <p>B.E. in Computer Science (2022 – 2026)</p>
        </section>
      </main>
    </div>
  );
};

export default ProfilePage;
