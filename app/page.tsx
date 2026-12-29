import Link from "next/link";
import CodeforcesWidget from "@/components/CodeforcesWidget";

const projects = [
  {
    number: "01",
    name: "Double Pendulum Simulation",
    description:
      "An interactive simulation exploring chaotic motion and the physics of a double pendulum.",
    technology: "C++ · OpenGL · WebAssembly",
    status: "LIVE",
    href: "/projects/double-pendulum",
  },
  {
    number: "02",
    name: "Project coming soon",
    description: "A space for another experiment or simulation.",
    technology: "Graphics · Simulation",
    status: "PLANNED",
    href: null,
  },
  {
    number: "03",
    name: "Project coming soon",
    description: "More experiments will be added as they take shape.",
    technology: "EXPERIMENTAL",
    status: "PLANNED",
    href: null,
  },
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Vidhan home">
          VIDHAN<span>.DEV</span>
        </a>

        <nav className="navigation" aria-label="Main navigation">
          <a href="#projects">Projects</a>
          <a href="#about">About</a>
          <a className="contact-link" href="mailto:hello@vidhan.dev">
            Get in touch <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </header>

      <section className="hero page-width" id="home">
        <div className="hero-content">
          <p className="eyebrow">
            <span className="status-dot" /> PERSONAL PROJECT SPACE
          </p>

          <h1>
            Building things.
            <br />
            <span>Exploring ideas.</span>
          </h1>

          <p className="hero-description">
            A collection of software experiments, interactive projects, and
            things I build while figuring out how the world works.
          </p>

          <a className="primary-link" href="#projects">
            Explore projects <span aria-hidden="true">↘</span>
          </a>

          <div className="hero-meta" aria-label="Areas of interest">
            <span>SOFTWARE</span>
            <span>COMPUTER SCIENCE</span>
            <span>RESEARCH</span>
          </div>
        </div>

        <div className="hero-widget">
          <CodeforcesWidget />
        </div>
      </section>

      <section className="projects-section page-width" id="projects">
        <div className="section-heading">
          <div>
            <p className="eyebrow">SELECTED WORK</p>
            <h2>
              Projects<span>.</span>
            </h2>
          </div>
          <p className="section-note">
            Experiments, builds, and interactive demonstrations.
          </p>
        </div>

        <div className="project-grid">
          {projects.map((project) => {
            const card = (
              <article className="project-card" key={project.number}>
                <div className="project-card-top">
                  <span className="project-number">{project.number}</span>
                  <span className="project-status">{project.status}</span>
                </div>

                <div className="project-preview" aria-hidden="true">
                  <span className="preview-mark">
                    {project.number === "01" ? "↗" : "[ ]"}
                  </span>
                  <span className="preview-caption">
                    {project.number === "01"
                      ? "DOUBLE PENDULUM"
                      : "INTERACTIVE SPACE"}
                  </span>
                </div>

                <div className="project-card-bottom">
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <div className="project-card-meta">
                    <span>{project.technology}</span>
                    <span className="project-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </div>
                </div>
              </article>
            );

            return project.href ? (
              <Link
                href={project.href}
                className="project-card-link"
                key={project.number}
              >
                {card}
              </Link>
            ) : (
              <div key={project.number}>{card}</div>
            );
          })}
        </div>

        <p className="coming-soon">
          MORE PROJECTS WILL APPEAR HERE AS THEY ARE BUILT.
        </p>
      </section>

      <section className="about-section page-width" id="about">
        <p className="eyebrow">A LITTLE ABOUT THIS SPACE</p>
        <div className="about-content">
          <h2>
            Curiosity, <span>made tangible.</span>
          </h2>
          <p>
            This is my corner of the internet for building, testing, and
            sharing ideas. From software and simulations to technical
            explorations, this space will grow alongside the projects.
          </p>
        </div>
      </section>

      <footer className="site-footer page-width">
        <a className="wordmark" href="#home">
          VIDHAN<span>.DEV</span>
        </a>
        <p>Built with curiosity. © 2026 Vidhan.</p>
        <a className="back-to-top" href="#home">
          BACK TO TOP ↑
        </a>
      </footer>
    </main>
  );
}