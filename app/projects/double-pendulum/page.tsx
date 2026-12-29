import Link from "next/link";

export default function DoublePendulumPage() {
  return (
    <main className="page-width pendulum-page">
      <Link href="/#projects" className="pendulum-back">
        ← BACK TO PROJECTS
      </Link>

      <section className="pendulum-heading">
        <p className="eyebrow">
          <span className="status-dot" />
          INTERACTIVE PHYSICS SIMULATION
        </p>

        <h1>
          Double <span>Pendulum.</span>
        </h1>

        <p className="pendulum-description">
          A numerical simulation of a double pendulum, exploring the
          fascinating behaviour of a chaotic physical system. Built in C++
          and brought to the browser using WebAssembly.
        </p>

        <div className="pendulum-tags">
          <span>C++</span>
          <span>OpenGL</span>
          <span>GLFW</span>
          <span>WebAssembly</span>
          <span>RK4 Integration</span>
        </div>
      </section>

      <section className="simulation-section">
        <div className="simulation-topbar">
          <span>LIVE SIMULATION</span>
          <span className="simulation-status">
            <span className="status-dot" />
            RUNNING IN BROWSER
          </span>
        </div>

        <div className="simulation-frame">
          <iframe
            src="/simulations/double-pendulum/double_pendulum.html"
            title="Interactive Double Pendulum Simulation"
            allow="fullscreen"
          />
        </div>

        <p className="simulation-note">
          Adjust the parameters inside the simulation to explore how the
          system responds to different initial conditions.
        </p>
      </section>

      <section className="pendulum-about">
        <div>
          <p className="eyebrow">01 / THE PROJECT</p>
          <h2>Simple equations.<br />Complex behaviour.</h2>
        </div>

        <p>
          The double pendulum is a classic example of a deterministic
          chaotic system. Even small changes in its initial conditions
          can lead to dramatically different motion over time.
          This simulation numerically integrates the equations of motion
          using the fourth-order Runge–Kutta method.
        </p>
      </section>

      <footer className="pendulum-footer">
        <Link href="/#projects">← Back to all projects</Link>
        <span>VIDHAN.DEV</span>
      </footer>
    </main>
  );
}