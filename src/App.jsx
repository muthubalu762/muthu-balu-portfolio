import "./App.css";


function App() {
  return (
    <div className="portfolio">
      <nav className="navbar">
        <h2>Muthu Balu</h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section id="home" className="hero">
        <div>
           <img src="/profile.jpg.jpeg" alt="Muthu Balu"  className="profile-image"/>
          <p className="hello">HELLO, I'M</p>

          <h1>Muthu Balu</h1>

          <h2>Full Stack Developer</h2>
             
             <p className="email-text">
            Email: muthubaluravi2000@gmail.com
            </p>
          <p>
            <p>
         Full Stack Developer passionate about building modern web
         applications and solving real-world problems using React,
         Node.js, Python, Django and MySQL.
    </p>
          </p>
</div>
          <div className="buttons">
  <a href="#projects" className="primary-btn">
    View Projects
  </a>

  <a href="/Muthu-Balu-Resume.pdf.pdf" download className="secondary-btn">
    Download Resume
  </a>
</div>
      </section>

      <section id="about" className="section">
        <h2>About Me</h2>

        <p>
          I am a passionate Full Stack Developer interested in building
          practical and user-friendly applications. I work with frontend,
          backend, databases and API development.
        </p>
      </section>

      <section id="skills" className="section">
        <h2>Technical Skills</h2>
<div className="skills">
  <div className="skill-card">
    <h3>Frontend</h3>
    <p>React.js</p>
    <p>JavaScript</p>
    <p>HTML & CSS</p>
  </div>

  <div className="skill-card">
    <h3>Backend</h3>
    <p>Node.js</p>
    <p>Express.js</p>
    <p>Python</p>
    <p>Django</p>
  </div>

  <div className="skill-card">
    <h3>Database</h3>
    <p>MySQL</p>
    <p>SQL</p>
  </div>

  <div className="skill-card">
    <h3>Tools & Libraries</h3>
    <p>Git & GitHub</p>
    <p>OpenCV</p>
    <p>NumPy</p>
    <p>Scikit-learn</p>
  </div>
</div>
       
      </section>

  <section id="projects" className="section">
  <h2>My Projects</h2>

  <div className="projects-grid">

    {/* 1. MCA Project */}
    <div className="project-card">
      <h3>Content-Based Image Retrieval (CBIR)</h3>

      <p>
        An image retrieval system developed as part of my MCA project
        to retrieve visually similar images based on image features.
      </p>

      <div className="project-tech">
        <span>Python</span>
        <span>OpenCV</span>
        <span>NumPy</span>
        <span>Scikit-learn</span>
      </div>
    </div>

    {/* 2. SQL Query Builder */}
    <div className="project-card">
      <h3>SQL Query Builder</h3>

      <p>
        A web-based SQL Query Builder that allows users to create
        SELECT, INSERT, UPDATE, DELETE, JOIN and UNION queries
        through an easy-to-use interface.
      </p>

      <div className="project-tech">
        <span>React.js</span>
        <span>Node.js</span>
        <span>Express.js</span>
        <span>MySQL</span>
      </div>
    </div>

    {/* 3. Matching Rule Builder */}
    <div className="project-card">
      <h3>Matching Rule Builder</h3>

      <p>
        A rule-based application for creating matching conditions
        and managing data matching rules between different sources.
      </p>

      <div className="project-tech">
        <span>React.js</span>
        <span>Node.js</span>
        <span>MySQL</span>
      </div>
    </div>

    {/* 4. Data Reconciliation */}
    <div className="project-card">
      <h3>Data Reconciliation</h3>

      <p>
        A data reconciliation application that compares records
        from different sources and identifies matching records
        and differences between the data.
      </p>

      <div className="project-tech">
        <span>Python</span>
        <span>Django</span>
        <span>React.js</span>
        <span>MySQL</span>
        <span>SQL</span>
      </div>
    </div>

  </div>
</section>

      <section id="education" className="section">
  <h2>Education</h2>

  <div className="education-grid">

    <div className="education-card">
      <span className="education-year">2020</span>
      <h3>Bachelor of Computer Applications</h3>
      <p>JJ. College of Arts & Science</p>
      <p>Bharathidasan University</p>
    </div>

    <div className="education-card">
      <span className="education-year">2022</span>
      <h3>Master of Computer Applications</h3>
      <p>JJ. College of Arts & Science</p>
      <p>Bharathidasan University</p>
    </div>

  </div>
</section>

      <section id="contact" className="section contact">
  <h2>Let's Connect</h2>

  <p>
    I am open to opportunities, collaborations and interesting
    software development projects.
  </p>

  <div className="contact-links">

    

    <a
      href="https://github.com/muthubalu762"
      target="_blank"
      rel="noreferrer"
    >
      GitHub
    </a>

    <a
      href="https://www.linkedin.com/in/r-muthubalu-29a06a292?utm_source=share_via&utm_content=profile&utm_medium=member_android"
      target="_blank"
      rel="noreferrer"
    >
      LinkedIn
    </a>

  </div>
</section>

      <footer>
        <p>© 2026 Muthu Balu. All Rights Reserved.</p>
      </footer>
    </div>
  );
}
export default App;