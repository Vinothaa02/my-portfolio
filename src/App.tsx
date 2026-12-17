import { useState } from "react";
import { motion } from "framer-motion";

import {
  Mail,
  ArrowDown,
  Download,
  ExternalLink,
  Menu,
} from "lucide-react";

import { Github, Linkedin } from "lucide-brands";
import "./App.css";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <main className="portfolio">
      <nav className="navbar">

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#education">Education</a>
          <a href="#achievements">Achievements</a>
          <a href="#contact">Contact</a>
          
        </div>
        

        <a href="#contact" className="nav-button">
          Let's Connect <ExternalLink size={15} />
        </a>

        <button
  className="mobile-menu"
  onClick={() => setMenuOpen(!menuOpen)}
  aria-label="Toggle navigation"
  aria-expanded={menuOpen}
>
  <Menu />
</button>

{menuOpen && (
  <div className="mobile-nav">
    {["Home", "About", "Skills", "Projects", "Education","Achievements", "Contact"].map((item) => (
      <a
        key={item}
        href={`#${item.toLowerCase()}`}
        onClick={() => setMenuOpen(false)}
      >
        {item}
      </a>
    ))}
  </div>
)}
      </nav>

      <section className="hero" id="home">
        <div className="stars">
          {Array.from({ length: 35 }).map((_, i) => (
            <span
              key={i}
              className="star"
              style={{
                left: `${(i * 37) % 100}%`,
                top: `${(i * 23) % 75}%`,
                animationDelay: `${(i % 5) * 0.6}s`,
              }}
            />
          ))}
        </div>

        <div className="moon" />

        <motion.div
          className="butterfly butterfly-one"
          animate={{ y: [0, -18, 0], x: [0, 12, 0], rotate: [0, 10, 0] }}
          transition={{ duration: 5, repeat: Infinity }}
        >
          🦋
        </motion.div>

        <motion.div
          className="butterfly butterfly-two"
          animate={{ y: [0, 15, 0], x: [0, -10, 0] }}
          transition={{ duration: 6, repeat: Infinity }}
        >
          🦋
        </motion.div>

        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <div className="availability">
            <span className="online-dot" />
            Available for opportunities
          </div>

          <p className="greeting">HELLO, WORLD! I'M</p>

          <h1>
            Vinothaa <span>S P</span>
          </h1>

          <h2>
            Aspiring <span>Software Developer</span>
          </h2>

          <p className="hero-description">
  Computer Science Engineering student passionate about
  software development, blockchain technology and machine learning.
  Exploring ideas and building practical solutions through technology.
</p>
          

          <div className="hero-actions">
            <a href="#projects" className="primary-button">
              Explore My Work <ArrowDown size={17} />
            </a>

            
            
                    <a
            href="/resume.pdf"
            download="Vinothaa_SP_Resume.pdf"
            className="resume-btn"
          >
            <Download size={18} />
            <span>Download Resume</span>
          </a>

          </div>

          <div className="social-links">
            <a href="https://github.com/Vinothaa02" target="_blank" rel="noreferrer" aria-label="GitHub">
              <Github />
            </a>
            <a href="https://www.linkedin.com/in/vinothaa-s-p-0360a9315/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <Linkedin />
            </a>
            <a href="mailto:vinothaasadaiyappan@gmail.com" aria-label="Email">
              <Mail />
            </a>
          </div>
        </motion.div>

        <div className="mountains mountain-back" />
        <div className="mountains mountain-middle" />
        <div className="mountains mountain-front" />

        <div className="scroll-indicator">
          <span />
          Scroll to explore
        </div>
      </section>

      
<section className="about-section" id="about">
  <div className="about-container">

    <motion.div
      className="about-left"
      initial={{ opacity: 0, x: -40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <p className="section-label">GET TO KNOW ME</p>

      <h2 className="section-heading">
        A Little About <span>Me</span>
      </h2>

      <div className="about-card">
        <div className="about-icon">✦</div>
        <p>
          Hello! I'm <strong>Vinothaa S P</strong>, a Computer
          Science and Engineering student with a passion for
          technology, innovation and problem-solving.
        </p>

        <p>
          I enjoy transforming ideas into practical solutions
          through programming and development. From exploring
          blockchain technology to building intelligent
          applications, I love learning something new with
          every project.
        </p>

        <p>
          My goal is to grow as a software developer, contribute
          to meaningful projects and create technology that
          makes a difference.
        </p>
      </div>

      <a href="#projects" className="about-link">
        Explore My Journey <span>↗</span>
      </a>
    </motion.div>

    <motion.div
      className="about-right"
      initial={{ opacity: 0, x: 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <div className="about-visual">
        <div className="about-orbit orbit-one" />
        <div className="about-orbit orbit-two" />

        <div className="about-moon">☾</div>
        <div className="about-butterfly">🦋</div>

        <div className="about-quote">
          <span>✧</span>
          <h3>Dream. Learn. Build.</h3>
          <p>Growing one line of code at a time.</p>
        </div>
      </div>

      <div className="education-card">
        <div className="education-icon">🎓</div>
        <div>
          <span>EDUCATION</span>
          <h3>B.E. Computer Science</h3>
          <p>KGISL Institute of Technology</p>
          <small>2024 – 2028</small>
        </div>
      </div>
    </motion.div>

  </div>
  
</section>

{/* TECHNICAL SKILLS */}
<section className="skills-section" id="skills">
  <div className="skills-container">
    <motion.div
      className="skills-heading"
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <p className="section-label">WHAT I WORK WITH</p>
      <h2 className="section-heading">
        My Technical <span>Skills</span>
      </h2>
      <p className="skills-description">
        Technologies and tools I'm learning and using to turn ideas
        into practical solutions.
      </p>
    </motion.div>

    <div className="skills-grid">
      {[
        {
          icon: "⌨️",
          title: "Programming Languages",
          skills: ["C", "Python", "JavaScript"]
        },
        {
          icon: "🎨",
          title: "Frontend Development",
          skills: ["HTML", "CSS", "React", "TypeScript"]
        },
        {
          icon: "⚙️",
          title: "Backend & Database",
          skills: ["Django", "MySQL", "MongoDB"]
        },
        {
          icon: "⛓️",
          title: "Blockchain Development",
          skills: ["Solidity", "Hardhat", "Ethers.js"]
        },
        {
          icon: "🤖",
          title: "Machine Learning",
          skills: ["KNN", "Random Forest", "Logistic Regression", "BERT"]
        },
        {
          icon: "🛠️",
          title: "Tools & Platforms",
          skills: ["Git", "GitHub", "VS Code"]
        }
      ].map((group, index) => (
        <motion.div
          className="skill-card"
          key={group.title}
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: index * 0.08 }}
        >
          <div className="skill-card-icon">{group.icon}</div>
          <h3>{group.title}</h3>
          <div className="skill-tags">
            {group.skills.map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>
        </motion.div>
      ))}
    </div>
  </div>
</section>


{/* PROJECTS SECTION */}
<section className="projects-section" id="projects">
  <div className="projects-container">

    <motion.div
      className="projects-heading"
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <p className="section-label">MY RECENT WORK</p>
      <h2 className="section-heading">
        Featured <span>Projects</span>
      </h2>
      <p className="projects-description">
        A collection of projects where I turn ideas into
        practical solutions using technology.
      </p>
    </motion.div>

    <div className="projects-grid">

      {
      [
  {
    number: "01",
    category: "BLOCKCHAIN DEVELOPMENT",
    title: "KGPay – Tokenized Campus",
    description:
      "Developed a campus-only token payment prototype that allows students to make digital payments to campus vendors using custom blockchain tokens, with transaction tracking.",
    technologies: ["React", "TypeScript", "Solidity", "Ethers.js"],
    highlight: "Polygon Amoy Testnet"
  },
  {
    number: "02",
    category: "MACHINE LEARNING",
    title: "IPL Winner Prediction Model",
    description:
      "Developed a machine learning project using historical IPL match and team data to explore patterns and predict match outcomes.",
    technologies: ["Python", "Machine Learning", "Predictive Analytics"],
    highlight: "National-Level Conference Presentation"
  },
  {
    number: "03",
    category: "WEB DEVELOPMENT",
    title: "Project Portal",
    description:
      "Built a web-based project management portal that supports project submission, management and tracking.",
    technologies: ["Django", "HTML", "CSS", "JavaScript", "MySQL"],
    highlight: "Academic Web Development Project"
  }
].map((project, index) => (
        <motion.article
          className="project-card"
          key={project.number}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
        >
          <div className="project-top">
            <span className="project-number">{project.number}</span>
            <span className="project-category">{project.category}</span>
          </div>

          <div className="project-content">
            <h3>{project.title}</h3>
            <p>{project.description}</p>

            <div className="project-tags">
              {project.technologies.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
          </div>

          <div className="project-footer">
            <span>✦ {project.highlight}</span>
          </div>
        </motion.article>
      ))}

    </div>
  </div>
</section>

{/* INTERNSHIP EXPERIENCE */}
<section className="experience-section" id="experience">
  <div className="experience-container">

    <motion.div
      className="experience-heading"
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <p className="section-label">MY PROFESSIONAL JOURNEY</p>
      <h2 className="section-heading">
        Internship <span>Experience</span>
      </h2>
      <p className="experience-description">
        Applying my knowledge to practical challenges and gaining
        real-world experience through hands-on learning.
      </p>
    </motion.div>

    <motion.div
      className="experience-card"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
    >
      <div className="experience-top">
        <div>
          <span className="experience-date">APRIL 2026 – JUNE 2026</span>
          <h3>AI/ML Intern</h3>
          <h4>Intel Skill Zone</h4>
        </div>
        <div className="experience-icon">🤖</div>
      </div>

      <p className="experience-project">
        Project: Mobile Phone Price Detection using KNN
      </p>

      <ul className="experience-list">
        <li>Worked on a machine learning project to predict mobile phone price categories.</li>
        <li>Prepared and processed data for model development.</li>
        <li>Trained and tested a K-Nearest Neighbors (KNN) model.</li>
        <li>Explored prediction results and model evaluation.</li>
      </ul>

      <div className="experience-tags">
        <span>Python</span>
        <span>KNN</span>
        <span>Machine Learning</span>
        <span>Data Analysis</span>
      </div>
    </motion.div>

  </div>
</section>



{/* EDUCATION & CERTIFICATIONS */}
<section className="education-section" id="education">
  <div className="education-container">

    <motion.div
      className="education-heading"
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <p className="section-label">MY ACADEMIC JOURNEY</p>
      <h2 className="section-heading">
        Education & <span>Certifications</span>
      </h2>
    </motion.div>

    <div className="education-layout">

      <div className="education-column">
        <h3 className="education-subtitle">🎓 Education</h3>

        <div className="timeline">

          <motion.div
            className="timeline-card"
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="timeline-date">2024 – 2028</span>
            <h4>B.E. Computer Science and Engineering</h4>
            <p>KGISL Institute of Technology</p>
            <span className="education-score">CGPA: 8.4 / 10</span>
          </motion.div>

          <motion.div
            className="timeline-card"
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
          >
            <span className="timeline-date">2024</span>
            <h4>Higher Secondary Education</h4>
            <p>Thambu Higher Secondary School</p>
            <span className="education-score">Percentage: 84%</span>
          </motion.div>


            <motion.div
              className="timeline-card"
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <span className="timeline-date">2022</span>
              <h4>Secondary School Education (SSLC)</h4>
              <p>Thambu Higher Secondary School</p>
              <span className="education-score">Percentage: 86%</span>
            </motion.div>


        </div>
      </div>

      <div className="certifications-column">
        <h3 className="education-subtitle">🏅 Certifications</h3>

        <motion.div
          className="certification-card"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="certification-icon">⛓️</div>
          <div>
            <h4>Blockchain Technology</h4>
            <p>Coursera</p>
          </div>
          <span className="certification-mark">✦</span>
        </motion.div>

        <motion.div
          className="certification-card"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
        >
          <div className="certification-icon">🍃</div>
          <div>
            <h4>MongoDB Student Certification</h4>
            <p>MongoDB</p>
          </div>
          <span className="certification-mark">✦</span>
        </motion.div>

        <motion.div
  className="certification-card"
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ delay: 0.3 }}
>
  <div className="certification-icon">🤖</div>
  <div>
    <h4>AI/ML Internship Certificate</h4>
    <p>Intel Skill Zone</p>
  </div>
  <span className="certification-mark">✦</span>
</motion.div>

        <motion.div
          className="certification-card"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <div className="certification-icon">🏆</div>
          <div>
            <h4>Project Experience Certificate</h4>
            <p>Mobile Phone Price Detection</p>
          </div>
          <span className="certification-mark">✦</span>
        </motion.div>


      </div>

      


    </div>
  </div>
</section>

{/* ACHIEVEMENTS & RESEARCH */}
<section className="achievements-section" id="achievements">
  <div className="achievements-container">
    <motion.div
      className="achievements-heading"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
    >
      <p className="section-label">MILESTONES & RECOGNITION</p>
      <h2 className="section-heading">
        Achievements <span>& Research</span>
      </h2>
      <p className="achievements-description">
        Highlights of my academic journey, technical presentations,
        and research activities.
      </p>
    </motion.div>

    <div className="achievements-grid">
      <motion.div className="achievement-card">
        <div className="achievement-icon">🏆</div>
        <h3>National-Level Conference</h3>
        <p>
          Presented the IPL Winner Prediction Model at a
          national-level conference.
        </p>
        <span>Technical Presentation</span>
      </motion.div>

      <motion.div className="achievement-card">
        <div className="achievement-icon">💡</div>
        <h3>PYExpo – Internal Hackathon</h3>
        <p>
          Participated in the KGISL internal hackathon with an
          AI/ML-based IPL Winner Prediction Model.
        </p>
        <span>AI / Machine Learning</span>
      </motion.div>

      <motion.div className="achievement-card">
        <div className="achievement-icon">📄</div>
        <h3>Research Work</h3>
        <p>
          Completed research work and initiated the journal
          publication process.
        </p>
        <span>Research & Development</span>
      </motion.div>
    </div>
  </div>
</section>


{/* CONTACT SECTION */}
<section className="contact-section" id="contact">
  <div className="contact-container">

    <motion.div
      className="contact-heading"
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <p className="section-label">LET'S CONNECT</p>
      <h2 className="section-heading">
        Let's Build Something <span>Great</span>
      </h2>
      <p>
        Have an opportunity, project idea or just want to connect?
        I'd love to hear from you!
      </p>
    </motion.div>

    <div className="contact-layout">

      <motion.div
        className="contact-info"
        initial={{ opacity: 0, x: -25 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
      >
        <h3>Get in Touch</h3>
        <p className="contact-info-text">
          I'm always open to discussing new opportunities,
          collaborations and interesting ideas.
        </p>

        <a href="mailto:vinothaasadaiyappan@gmail.com" className="contact-item">
          <span className="contact-icon">✉</span>
          <span>
            <small>Email</small>
            <strong>vinothaasadaiyappan@gmail.com</strong>
          </span>
        </a>

        <a href="https://github.com/Vinothaa02"
           target="_blank"
           rel="noreferrer"
           className="contact-item">
          <span className="contact-icon">⌘</span>
          <span>
            <small>GitHub</small>
            <strong>github.com/Vinothaa02</strong>
          </span>
        </a>

        <a href="https://www.linkedin.com/in/vinothaa-s-p-0360a9315/"
           target="_blank"
           rel="noreferrer"
           className="contact-item">
          <span className="contact-icon">in</span>
          <span>
            <small>LinkedIn</small>
            <strong>Connect with me</strong>
          </span>
        </a>
      </motion.div>

      <motion.form
        className="contact-form"
        action="https://formsubmit.co/vinothaasadaiyappan@gmail.com"
        method="POST"
        initial={{ opacity: 0, x: 25 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
      >
        <input type="hidden" name="_subject" value="New Portfolio Message" />
        <input type="hidden" name="_captcha" value="true" />

        <label htmlFor="name">Your Name</label>
        <input
          id="name"
          type="text"
          name="name"
          placeholder="Enter your name"
          required
        />

        <label htmlFor="email">Your Email</label>
        <input
          id="email"
          type="email"
          name="email"
          placeholder="Enter your email"
          required
        />

        <label htmlFor="message">Your Message</label>
        <textarea
          id="message"
          name="message"
          rows={5}
          placeholder="Write your message..."
          required
        />

        <button type="submit" className="contact-submit">
          Send Message <span>↗</span>
        </button>
      </motion.form>

    </div>
  </div>
</section>

<footer className="portfolio-footer">
  <p>Designed & Built with 💜 by Vinothaa S P</p>
  <a href="#home">Back to Top ↑</a>
</footer>





    </main>
    
  );
}

export default App;
