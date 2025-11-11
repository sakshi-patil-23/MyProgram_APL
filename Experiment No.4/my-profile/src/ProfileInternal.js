import React from "react";

const ProfileInternal = () => {
  return (
    <>
      <style>{`
        .resume-container { display: flex; max-width: 1000px; margin: 30px auto; background: #fff; border: 1px solid #ddd; }
        .sidebar { width: 260px; padding: 20px; background: #f8f8f8; text-align: center; border-right: 1px solid #e6e6e6; }
        .resume-photo { width: 110px; height: 110px; border-radius: 50%; margin: 0 auto 12px; border: 3px solid #ccc; }
        .resume-name { font-size: 20px; font-weight: bold; margin: 6px 0; }
        .resume-role { font-size: 13px; color: #555; margin: 4px 0 12px 0; }
        .resume-main { flex: 1; padding: 20px 30px; }
        .resume-section { margin-bottom: 18px; }
        .resume-section h2 { font-size: 16px; color: #333; border-bottom: 1px solid #e6e6e6; padding-bottom: 6px; margin-bottom: 8px; }
        .resume-section p { font-size: 14px; color: #333; line-height: 1.4; }
        .resume-section ul { margin: 8px 0 0 16px; }
        .resume-section li { font-size: 14px; margin-bottom: 6px; }
      `}</style>

      <div className="resume-container">
        {/* Sidebar */}
        <aside className="sidebar">
          <img src="/photo.jpg" alt="Profile" className="resume-photo" />
          <h1 className="resume-name">Sakshi Patil</h1>
          <p className="resume-role">
            Computer Science Engineer | Web Developer
          </p>
          <p>Email: sakshipatil@example.com</p>
          <p>Location: Kolhapur, Maharashtra</p>
          <p>Phone: +91 9876543210</p>
        </aside>

        {/* Main Content */}
        <main className="resume-main">
          <section className="resume-section">
            <h2>About</h2>
            <p>
              Passionate about building software solutions with a strong
              foundation in Java, Python, HTML and CSS. Enjoy problem solving,
              collaborating with teams and learning new technologies.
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
            <div>
              <strong>Blood Bank Management System</strong>
              <p>Platform to manage donors, requests and blood stock.</p>
            </div>
            <div>
              <strong>Salary Management System</strong>
              <p>Automates salary calculation and record keeping.</p>
            </div>
            <div>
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
    </>
  );
};

export default ProfileInternal;
