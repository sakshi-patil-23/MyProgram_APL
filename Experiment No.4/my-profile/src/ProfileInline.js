import React from "react";

const ProfileInline = () => {
  return (
    <div
      style={{
        display: "flex",
        maxWidth: "1000px",
        margin: "30px auto",
        background: "#fff",
        border: "1px solid #ddd",
      }}
    >
      {/* Sidebar */}
      <aside
        style={{
          width: "260px",
          padding: "20px",
          background: "#f8f8f8",
          textAlign: "center",
          borderRight: "1px solid #e6e6e6",
        }}
      >
        <img
          src="/photo.jpg"
          alt="Profile"
          style={{
            width: "110px",
            height: "110px",
            borderRadius: "50%",
            objectFit: "cover",
            display: "block",
            margin: "0 auto 12px auto",
            border: "3px solid #ccc",
          }}
        />
        <h1 style={{ margin: "6px 0", fontSize: "20px", fontWeight: "bold" }}>
          Sakshi Patil
        </h1>
        <p style={{ fontSize: "13px", color: "#555", margin: "4px 0 12px 0" }}>
          Computer Science Engineer | Web Developer
        </p>
        <div>
          <p style={{ fontSize: "13px", color: "#444" }}>
            Email: sakshipatil@example.com
          </p>
          <p style={{ fontSize: "13px", color: "#444" }}>
            Location: Kolhapur, Maharashtra
          </p>
          <p style={{ fontSize: "13px", color: "#444" }}>
            Phone: +91 9876543210
          </p>
        </div>
      </aside>

      {/* Main Content */}
      <main style={{ flex: 1, padding: "20px 30px" }}>
        <section style={{ marginBottom: "18px" }}>
          <h2
            style={{
              fontSize: "16px",
              color: "#333",
              borderBottom: "1px solid #e6e6e6",
              paddingBottom: "6px",
            }}
          >
            About
          </h2>
          <p style={{ fontSize: "14px", color: "#333", lineHeight: "1.4" }}>
            Passionate about building software solutions with a strong foundation
            in Java, Python, HTML and CSS. Enjoy problem solving, collaborating
            with teams and learning new technologies.
          </p>
        </section>

        <section style={{ marginBottom: "18px" }}>
          <h2
            style={{
              fontSize: "16px",
              color: "#333",
              borderBottom: "1px solid #e6e6e6",
              paddingBottom: "6px",
            }}
          >
            Skills
          </h2>
          <ul style={{ margin: "8px 0 0 16px" }}>
            <li style={{ fontSize: "14px" }}>Java</li>
            <li style={{ fontSize: "14px" }}>Python</li>
            <li style={{ fontSize: "14px" }}>HTML & CSS</li>
            <li style={{ fontSize: "14px" }}>React</li>
            <li style={{ fontSize: "14px" }}>MySQL</li>
          </ul>
        </section>

        <section style={{ marginBottom: "18px" }}>
          <h2
            style={{
              fontSize: "16px",
              color: "#333",
              borderBottom: "1px solid #e6e6e6",
              paddingBottom: "6px",
            }}
          >
            Projects
          </h2>
          <div style={{ marginBottom: "10px" }}>
            <strong>Blood Bank Management System</strong>
            <p>Platform to manage donors, requests and blood stock.</p>
          </div>
          <div style={{ marginBottom: "10px" }}>
            <strong>Salary Management System</strong>
            <p>Automates salary calculation and record keeping.</p>
          </div>
          <div style={{ marginBottom: "10px" }}>
            <strong>E-Learning Hub</strong>
            <p>Centralized learning platform for students.</p>
          </div>
        </section>

        <section>
          <h2
            style={{
              fontSize: "16px",
              color: "#333",
              borderBottom: "1px solid #e6e6e6",
              paddingBottom: "6px",
            }}
          >
            Education
          </h2>
          <p>D.Y. Patil College of Engineering & Technology</p>
          <p>B.E. in Computer Science (2022 – 2026)</p>
        </section>
      </main>
    </div>
  );
};

export default ProfileInline;
