import React from "react";
import "./App.css";
import profilePhoto from "./IMG-20250214-WA0006.jpg"; // Make sure this path is correct

const App = () => {
  const handleFormSubmit = (e) => {
    e.preventDefault();
    alert("This is a demo. In a real app, this would send your message.");
  };

  return (
    <>
      <nav className="navbar">
        <div className="nav-container">
          <div className="logo">NA</div>
          <ul className="nav-menu">
            {["about", "education", "projects", "skills", "contact"].map((link) => (
              <li key={link}>
                <a href={`#${link}`} className="nav-link">
                  {link.charAt(0).toUpperCase() + link.slice(1)}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <section id="about" className="section modern-hero">
        <div className="modern-hero-container">
          <div className="hero-text">
            <p className="intro">Hi! 👋 I am Natkunam Annsankavi.</p>
            <h1>
              A <span className="highlight">full-stack developer</span><br />
              from Sri Lanka
            </h1>
            <div className="button-group">
              <a href="#contact" className="btn primary">Contact me</a>
              <a href="#projects" className="btn secondary">View portfolio</a>
            </div>
          </div>
          <div className="hero-image">
            <div className="image-background">
              <img
                src={profilePhoto}
                alt="Natkunam Annsankavi"
                className="profile-photo"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="education" className="section card-section">
        <h2 className="section-title">Education</h2>
        <div className="card-list">
          <div className="card">
            <h3>Advanced Level</h3>
            <p>St Theresa Girls College (2021–2024)</p>
          </div>
          <div className="card">
            <h3>Ordinary Level</h3>
            <p>(2019–2021) – Tamil, Maths, English, etc.</p>
          </div>
          <div className="card">
            <h3>Full Stack Development</h3>
            <p>IAT Technologies (2025–Present)</p>
          </div>
          <div className="card">
            <h3>Basic Computer</h3>
            <p>Donbosco Infotech (2024–Present)</p>
          </div>
        </div>
      </section>

      <section id="projects" className="section card-section">
        <h2 className="section-title">Projects</h2>
        <div className="card-list">
          <div className="card">
            <h3>Portfolio Website</h3>
            <p>Built using HTML, CSS, Bootstrap</p>
          </div>
          <div className="card">
            <h3>Calculator App</h3>
            <p>JavaScript validation with user-friendly UI</p>
          </div>
          <div className="card">
            <h3>DOM Manipulation</h3>
            <p>Real-time updates using vanilla JS</p>
          </div>
        </div>
      </section>

      <section id="skills" className="section card-section">
        <h2 className="section-title">Skills</h2>
        <div className="skills-grid">
          <div className="skill-card">
            <h3>Technical Skills</h3>
            <ul>
              <li>HTML, CSS, JavaScript, Bootstrap</li>
              <li>Visual Studio, GitHub, Canva, CapCut</li>
            </ul>
          </div>
          <div className="skill-card">
            <h3>Soft Skills</h3>
            <ul>
              <li>Communication, Teamwork, Time Management</li>
              <li>Work ethic, Video & Photo Editing</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="contact" className="section card-section">
        <h2 className="section-title">Contact</h2>
        <div className="contact-container">
          <div className="contact-info">
            <p>📞 +94 770547844</p>
            <p>📧 natkunamannsankavi@gmail.com</p>
          </div>
          <form className="contact-form" onSubmit={handleFormSubmit}>
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <textarea placeholder="Your Message" required />
            <button type="submit">Send Message</button>
          </form>
        </div>
      </section>
    </>
  );
};

export default App;
