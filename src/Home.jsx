import React from "react";
import "../App.css";

function Home() {
  return (
    <div className="wrapper">
      <header className="hero">
        <img src="/annsankavi.jpg" alt="Natkunam Annsankavi" className="profile-pic" />
        <h1>Natkunam Annsankavi</h1>
        <p className="subtitle">Front-end Developer</p>
      </header>

      <section className="section">
        <h2>Summary</h2>
        <p>
          Passionate Front-End Developer with hands-on experience in building responsive websites using HTML, CSS, JavaScript, and Bootstrap. Eager to grow in a team environment and contribute to real-world web development projects.
        </p>
      </section>

      <section className="section">
        <h2>Contact</h2>
        <ul>
          <li>📞 +94 770547844</li>
          <li>📧 <a href="mailto:natkunamannsankavi@gmail.com">natkunamannsankavi@gmail.com</a></li>
          <li>📍 Sampath bank Lane, Karadipokku Kilinochchi</li>
        </ul>
      </section>

      <section className="section">
        <h2>Education</h2>
        <p>
          <strong>Kn/st.Theresa Girls College</strong> <br />
          Advanced Level (March 2021 – March 2024)
        </p>
        <p>
          <strong>Ordinary Level (2019–2021)</strong> <br />
          Subjects: Tamil-B, Religion-A, English-C, Maths-A, Science-C, History-B, Entrepreneurship-A, Agriculture-B, Tamil Literature-A
        </p>
        <p>
          <strong>IAT Technologies – Don Bosco</strong> <br />
          Full Stack Development (2024–2025)
        </p>
      </section>

      <section className="section">
        <h2>Technical Skills</h2>
        <div className="badge-list">
          {["HTML", "CSS", "JavaScript", "Bootstrap", "React", "MySQL", "Photoshop", "Microsoft Office"].map(skill => (
            <span className="badge" key={skill}>{skill}</span>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Soft & Tool Skills</h2>
        <ul>
          <li>LANGUAGES: HTML, CSS, JavaScript, Bootstrap</li>
          <li>TOOLS: Visual Studio, GitHub, Canva, CapCut</li>
          <li>SOFT SKILLS: Communication, Teamwork, Time Management, Strong Work Ethic, Video & Photo Editing</li>
        </ul>
      </section>

      <footer className="section">
        <h2>Declaration</h2>
        <p>
          I hereby declare that all the information provided above is true and correct to the best of my knowledge and belief.
        </p>
        <p>03.07.2025 &nbsp;&nbsp;&nbsp; Signature - ந. அன்னசங்கவி</p>
      </footer>
    </div>
  );
}

export default Home;
