import { useState } from "react";

const skills = ["HTML", "CSS", "JavaScript", "React", "Node.js", "Express", "MongoDB"];

const projects = [
  { title: "To-Do App", desc: "Task manager with reorder and delete controls." },
  { title: "Snake & Ladder", desc: "Two-player browser board game." },
  { title: "E-Commerce App", desc: "Online store with cart, payment, and seller panel." }
];

export default function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSent(true);
    setName("");
    setEmail("");
    setMessage("");
  }

  return (
    <div className="portfolio">
      <header className="navbar">
        <h2>My Portfolio</h2>
        <nav>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <section id="about" className="section hero">
        <h1>Hi, I am Chirag</h1>
        <p>Full-Stack Web Developer building clean and simple web applications.</p>
      </section>

      <section id="skills" className="section">
        <h2>Skills</h2>
        <div className="skills-list">
          {skills.map((skill) => (
            <span key={skill} className="badge">{skill}</span>
          ))}
        </div>
      </section>

      <section id="projects" className="section">
        <h2>Projects</h2>
        <div className="projects-grid">
          {projects.map((p) => (
            <div key={p.title} className="card">
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="section">
        <h2>Contact</h2>
        <form onSubmit={handleSubmit} className="contact-form">
          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            type="email"
            placeholder="Your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <textarea
            placeholder="Your Message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
          />
          <button type="submit">Send Message</button>
        </form>
        {sent && <p className="success">Message sent successfully!</p>}
      </section>
    </div>
  );
}
