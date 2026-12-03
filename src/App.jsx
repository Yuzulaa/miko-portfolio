import { useEffect, useRef } from "react";
import "./App.css";

// BASE: Makes image/file paths work locally AND on GitHub Pages / Vercel / Netlify.
// Files inside the "public" folder are read through this path.
const BASE = import.meta.env.BASE_URL;

// LINKS: All contact links in one place so they are easy to edit.
const LINKS = {
  github: "https://github.com/Yuzulaa",
  linkedin: "https://www.linkedin.com/in/your-linkedin-here", // TODO: put your real LinkedIn URL
  email: "mikomiru8@gmail.com",
  resume: `${BASE}resume.pdf`, // TODO: put resume.pdf inside the "public" folder
};

// PROJECT DATA: Details for each project in the portfolio.
// "github" and "live" are the links required by the project guidelines.
// If a link is left empty (""), its button is simply not shown.
const projects = [
  {
    number: "01",
    name: "Kapepare Website",
    description:
      "A coffee shop website project focused on presenting information through a clean and user-friendly design.",
    technologies: ["HTML", "CSS", "JavaScript"],
    image: `${BASE}kapepare.webp`,
    github:  "https://github.com/Yuzulaa/KAPEPARE", // TODO: link to this project's repository
    live: "",
  },
  {
    number: "02",
    name: "Smart Room IPT Project",
    description:
      "A smart room project exploring how technology can make everyday spaces more convenient.",
    technologies: ["Java", "HTML", "CSS"],
    image: `${BASE}smartroom.webp`,
    github: "https://github.com/Yuzulaa/SmartRoomIPT.git", // TODO: link to this project's repository
    live: "",
  },
  {
    number: "03",
    name: "Student Academic Dashboard",
    description:
      "A React dashboard designed to organize student academic information and display useful statistics.",
    technologies: ["React", "JavaScript", "CSS"],
    image: `${BASE}dashboard.webp`,
    github: "https://github.com/Yuzulaa", // TODO: link to this project's repository
    live: "",
  },
];

// SKILLS DATA: Technologies I have experience with.
const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "React",
  "Java",
  "Python",
  "MySQL",
];

// MARQUEE TEXT: Repeated so the moving strip is always wider than the screen.
const marqueeText = "DEVELOPMENT ✦ CREATIVITY ✦ TECHNOLOGY ✦ ".repeat(3);

// GALLERY DATA: Builds one row of cards for the diagonal gallery.
// "offset" shifts which project starts the row so the rows look different.
const galleryRow = (offset) =>
  Array.from({ length: 14 }, (_, i) => projects[(i + offset) % projects.length]);

function App() {
  // REFS: Direct access to elements that change very often (no re-render needed).
  const cursorRef = useRef(null);
  const galleryRef = useRef(null);

  // EFFECT 1: Makes the custom cursor follow the mouse and grow over clickable things.
  useEffect(() => {
    const moveCursor = (event) => {
      const cursor = cursorRef.current;
      if (!cursor) return;

      cursor.style.left = `${event.clientX}px`;
      cursor.style.top = `${event.clientY}px`;
      cursor.classList.add("cursor-ready");

      // Grow the cursor when hovering a button, link, or card.
      const overClickable = event.target.closest(
        "button, a, .project-card, .gallery-card"
      );
      cursor.classList.toggle("cursor-hover", Boolean(overClickable));
    };

    window.addEventListener("mousemove", moveCursor);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
    };
  }, []);

  // EFFECT 2: Reveals elements when they enter the screen.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    document.querySelectorAll(".scroll-reveal").forEach((element) => {
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  // EFFECT 3: Sends the scroll position to CSS so the space background,
  // the progress bar, and the diagonal gallery can move while scrolling.
  useEffect(() => {
    const root = document.documentElement;
    let waiting = false; // Limits updates to once per animation frame.

    const update = () => {
      const scrollY = window.scrollY;
      const maxScroll = root.scrollHeight - window.innerHeight;

      // --scroll-position: pixels scrolled (used by the parallax background).
      root.style.setProperty("--scroll-position", Math.round(scrollY));

      // --scroll-progress: 0 to 1 (used by the progress bar at the top).
      root.style.setProperty(
        "--scroll-progress",
        maxScroll > 0 ? scrollY / maxScroll : 0
      );

      // --gallery-progress: 0 to 1 while the gallery crosses the screen.
      const gallery = galleryRef.current;
      if (gallery) {
        const box = gallery.getBoundingClientRect();
        const progress =
          (window.innerHeight - box.top) / (window.innerHeight + box.height);
        const clamped = Math.min(1, Math.max(0, progress));
        gallery.style.setProperty("--gallery-progress", clamped.toFixed(4));
      }

      waiting = false;
    };

    const handleScroll = () => {
      if (!waiting) {
        waiting = true;
        window.requestAnimationFrame(update);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    update();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  // FUNCTION: Smoothly scrolls to a selected section.
  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  // FUNCTION: Saves the mouse position inside a card so CSS can draw a glow under it.
  const handleGlow = (event) => {
    const box = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mx", `${event.clientX - box.left}px`);
    event.currentTarget.style.setProperty("--my", `${event.clientY - box.top}px`);
  };

  return (
    <div className="app">

      {/* SCROLL PROGRESS: A thin gradient bar that fills as you scroll. */}
      <div className="scroll-progress"></div>

      {/* COSMIC BACKGROUND: Fixed layers that move at different speeds while scrolling. */}
      <div className="space-background">
        <div className="star-layer stars-far"></div>
        <div className="star-layer stars-mid"></div>
        <div className="star-layer stars-near"></div>

        <div className="nebula nebula-one"></div>
        <div className="nebula nebula-two"></div>
        <div className="nebula nebula-three"></div>

        <div className="bg-planet"></div>
        <div className="bg-moon"></div>

        <span className="shooting-star shoot-one"></span>
        <span className="shooting-star shoot-two"></span>
        <span className="shooting-star shoot-three"></span>
      </div>

      {/* CUSTOM CURSOR: A glowing circle that follows the mouse. */}
      <div className="custom-cursor" ref={cursorRef}></div>

      {/* NAVBAR: Buttons that navigate to the page sections. */}
      <nav className="navbar">
        <button
          className="brand"
          onClick={() => scrollToSection("home")}
        >
          MM<span>.</span>
        </button>

        <div className="nav-links">
          <button onClick={() => scrollToSection("home")}>Home</button>
          <button onClick={() => scrollToSection("about")}>About</button>
          <button onClick={() => scrollToSection("projects")}>Projects</button>

          <button
            className="nav-contact"
            onClick={() => scrollToSection("contact")}
          >
            Contact
          </button>
        </div>
      </nav>

      <main>

        {/* HERO SECTION: Main introduction of the portfolio. */}
        <section className="section hero" id="home">

          <div className="hero-content">
            <p className="eyebrow">
              <span className="status-dot"></span>
              WELCOME TO MY PORTFOLIO
            </p>

            <h1>
              Miko Miru
              <br />
              <span>Robles.</span>
            </h1>

            <h2 className="hero-role">Aspiring Full Stack Developer</h2>

            <p className="hero-description">
              Exploring technology, building projects, and turning
              ideas into meaningful digital experiences.
            </p>

            <div className="hero-buttons">
              <button
                className="primary-button"
                onClick={() => scrollToSection("projects")}
              >
                Explore My Work <span className="btn-arrow">↗</span>
              </button>

              <button
                className="secondary-button"
                onClick={() => scrollToSection("contact")}
              >
                Contact Me
              </button>
            </div>

            <div className="hero-socials">
              <a href={LINKS.github} target="_blank" rel="noreferrer">
                GITHUB ↗
              </a>
              <a href={LINKS.linkedin} target="_blank" rel="noreferrer">
                LINKEDIN ↗
              </a>
              <span>PHILIPPINES</span>
            </div>
          </div>

          {/* HERO ART: Decorative planet and orbit animations. */}
          <div className="hero-art">
            <div className="orbit orbit-one"></div>
            <div className="orbit orbit-two"></div>
            <div className="orbit orbit-three"></div>

            <div className="planet">
              <span>MM</span>
            </div>

            <span className="orbit-label label-top">CREATIVE MIND</span>
            <span className="orbit-label label-bottom">DEVELOPER IN PROGRESS</span>

            <span className="floating-star star-a">✦</span>
            <span className="floating-star star-b">✧</span>
            <span className="floating-star star-c">✦</span>
          </div>

          <div className="scroll-indicator">
            <span></span>
            SCROLL TO EXPLORE
          </div>
        </section>

        {/* MARQUEE: Moving text strip between sections. */}
        <div className="marquee">
          <div className="marquee-track">
            <span>{marqueeText}</span>
            <span>{marqueeText}</span>
          </div>
        </div>

        {/* ABOUT SECTION: Personal introduction, resume link, and photo. */}
        <section className="section about" id="about">

          <div className="section-heading scroll-reveal">
            <p className="eyebrow">01 / ABOUT ME</p>
            <h2>
              A little about <span>myself.</span>
            </h2>
          </div>

          <div className="about-grid">

            <div className="scroll-reveal">
              <h3 className="about-intro">
                Learning, building, and growing through technology.
              </h3>

              <p className="about-text">
                I'm an aspiring full-stack developer who enjoys
                building websites and exploring how technology can
                solve real-world problems. I have experience working
                with HTML, CSS, JavaScript, React, Java, Python,
                and MySQL.
              </p>

              <p className="about-text">
                I'm continuously learning, improving my skills,
                and challenging myself through different projects.
                My goal is to become a developer who creates useful,
                creative, and user-friendly applications.
              </p>

              {/* RESUME LINK: Required by the project guidelines. */}
              <a
                className="secondary-button resume-button"
                href={LINKS.resume}
                target="_blank"
                rel="noreferrer"
              >
                View My Resume <span className="btn-arrow">↗</span>
              </a>
            </div>

            {/* ABOUT CARD: Photo and quick personal details. */}
            <div className="about-card glow-card scroll-reveal" onMouseMove={handleGlow}>
              <div className="portrait">
                <img
                  src={`${BASE}profile.png`}
                  alt="Portrait of Miko Miru Robles"
                />
              </div>

              <p className="card-label">QUICK INFORMATION</p>

              <div className="detail-row">
                <span>NAME</span>
                <strong>Miko Miru Robles</strong>
              </div>

              <div className="detail-row">
                <span>ROLE</span>
                <strong>Aspiring Full Stack Developer</strong>
              </div>

              <div className="detail-row">
                <span>FOCUS</span>
                <strong>Web Development</strong>
              </div>

              <div className="detail-row">
                <span>EMAIL</span>
                <strong>{LINKS.email}</strong>
              </div>
            </div>

          </div>
        </section>

        {/* SKILLS SECTION: Displays technical skills. */}
        <section className="section skills" id="skills">

          <div className="section-heading scroll-reveal">
            <p className="eyebrow">02 / MY SKILLS</p>
            <h2>
              Technologies I <span>explore.</span>
            </h2>
          </div>

          <div className="skills-list">
            {skills.map((skill, index) => (
              <div
                className="skill-item scroll-reveal"
                key={skill}
                style={{ "--reveal-delay": `${index * 70}ms` }}
              >
                <span className="skill-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                {skill}

                <span className="skill-symbol">✦</span>
              </div>
            ))}
          </div>
        </section>

        {/* PROJECTS SECTION: Showcases my previous work. */}
        <section className="section projects" id="projects">

          <div className="section-heading scroll-reveal">
            <p className="eyebrow">03 / SELECTED WORK</p>
            <h2>
              Things I've <span>built.</span>
            </h2>
            <p className="section-description">
              A collection of projects I've worked on while
              learning and developing my skills.
            </p>
          </div>

          <div className="project-list">
            {projects.map((project, index) => (
              <article
                className="project-card glow-card scroll-reveal"
                key={project.number}
                style={{ "--reveal-delay": `${index * 100}ms` }}
                onMouseMove={handleGlow}
              >

                {/* PROJECT IMAGE: Screenshot of the project. */}
                <div className="project-image">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={`${project.name} screenshot`}
                      loading="lazy"
                    />
                  ) : (
                    <div className="project-image-placeholder">
                      <span>{project.number}</span>
                      <p>{project.name}</p>
                    </div>
                  )}

                  {/* OVERLAY: Displays the project title on hover. */}
                  <div className="project-overlay">
                    <h3>{project.name}</h3>
                    <span>PROJECT PREVIEW ✦</span>
                  </div>
                </div>

                {/* PROJECT INFO: Description, technologies, and links. */}
                <div className="project-info">
                  <p className="eyebrow">PROJECT {project.number}</p>

                  <h3>{project.name}</h3>

                  <p>{project.description}</p>

                  <div className="technology-list">
                    {project.technologies.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>

                  <div className="project-links">
                    {project.github && (
                      <a
                        className="project-link"
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                      >
                        GitHub <span className="btn-arrow">↗</span>
                      </a>
                    )}

                    {project.live && (
                      <a
                        className="project-link"
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Live Demo <span className="btn-arrow">↗</span>
                      </a>
                    )}
                  </div>
                </div>

              </article>
            ))}
          </div>
        </section>

        {/* DIAGONAL GALLERY: Rows of images that slide sideways along a diagonal line as you scroll. */}
        <section className="diagonal-gallery" id="gallery" ref={galleryRef}>

          <div className="section">
            <div className="section-heading scroll-reveal">
              <p className="eyebrow">04 / IN MOTION</p>
              <h2>
                A closer <span>look.</span>
              </h2>
              <p className="section-description">
                Scroll to send my projects drifting across the galaxy.
              </p>
            </div>
          </div>

          <div className="diagonal-viewport">
            <div className="diagonal-stage">

              {/* Row 1 moves left to right, row 2 right to left, row 3 left to right. */}
              <div className="gallery-row row-forward">
                {galleryRow(0).map((project, i) => (
                  <div className="gallery-card" key={`a-${i}`}>
                    <img src={project.image} alt="" loading="lazy" />
                    <span>{project.name}</span>
                  </div>
                ))}
              </div>

              <div className="gallery-row row-backward">
                {galleryRow(1).map((project, i) => (
                  <div className="gallery-card" key={`b-${i}`}>
                    <img src={project.image} alt="" loading="lazy" />
                    <span>{project.name}</span>
                  </div>
                ))}
              </div>

              <div className="gallery-row row-forward">
                {galleryRow(2).map((project, i) => (
                  <div className="gallery-card" key={`c-${i}`}>
                    <img src={project.image} alt="" loading="lazy" />
                    <span>{project.name}</span>
                  </div>
                ))}
              </div>

            </div>
          </div>
        </section>

        {/* CONTACT SECTION: Ways to get in touch with me. */}
        <section className="section contact" id="contact">

          <p className="eyebrow scroll-reveal">05 / GET IN TOUCH</p>

          <h2 className="scroll-reveal">
            Let's create something <span>great.</span>
          </h2>

          <p className="contact-description scroll-reveal">
            Have a question, an idea, or an opportunity?
            Feel free to reach out. I'd be happy to connect.
          </p>

          <a
            className="primary-button contact-button scroll-reveal"
            href={`mailto:${LINKS.email}`}
          >
            Send Me an Email <span className="btn-arrow">↗</span>
          </a>

          <div className="contact-links scroll-reveal">
            <a href={LINKS.github} target="_blank" rel="noreferrer">
              GITHUB ↗
            </a>

            <a href={LINKS.linkedin} target="_blank" rel="noreferrer">
              LINKEDIN ↗
            </a>

            <a href={`mailto:${LINKS.email}`}>EMAIL ↗</a>
          </div>
        </section>

      </main>

      {/* FOOTER: Copyright and back-to-top button. */}
      <footer className="footer">
        <p>© 2026 MIKO MIRU ROBLES</p>
        <p>DESIGNED AND DEVELOPED WITH CURIOSITY.</p>

        <button onClick={() => scrollToSection("home")}>BACK TO TOP ↑</button>
      </footer>

    </div>
  );
}

export default App;