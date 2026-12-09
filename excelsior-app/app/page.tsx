import Image from "next/image";

const stages = [
  "Problem identification",
  "Related ideas",
  "Possible solutions",
  "Develop the best idea",
  "Present the solution",
  "Evaluate and recommend",
];

export default function HomePage() {
  return (
    <main className="landing-page">
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Excelsior home">
          <Image
            className="brand-mark"
            src="/excelsior-rocket.svg"
            alt=""
            width={38}
            height={38}
            priority
          />
          <span>excelsior</span>
        </a>
      </header>

      <section className="hero" id="home" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="hero-label">
            <span className="label-dot" aria-hidden="true" />
            Heritage Based Curriculum · School projects
          </p>
          <h1 id="hero-title">
            Big ideas begin
            <br />
            <span>close to home.</span>
          </h1>
          <p className="hero-description">
            Excelsior is an AI agent that helps you turn knowledge, stories and
            skills in your community into a complete school project, from first
            problem to final presentation.
          </p>
          <a className="primary-action" href="#project-preview">
            Start a project
            <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
              <path d="M4 10h11m-4-4 4 4-4 4" />
            </svg>
          </a>
          <p className="hero-note">Built for students. Rooted in local knowledge.</p>
        </div>

        <div className="project-preview" id="project-preview">
          <div className="preview-heading">
            <div>
              <p className="preview-kicker">A project takes shape</p>
              <h2>One idea. Six clear stages.</h2>
            </div>
            <span className="sample-tag">Sample outline</span>
          </div>

          <div className="project-example">
            <div className="example-intro">
              <span className="example-index">IDEA 01</span>
              <h3>Keeping local seed knowledge alive</h3>
              <p>
                A sample starting point inspired by the knowledge shared across
                generations.
              </p>
              <div className="example-rule" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
            </div>

            <ol className="stage-list">
              {stages.map((stage, index) => (
                <li key={stage}>
                  <span className="stage-number">0{index + 1}</span>
                  <span>{stage}</span>
                  <svg aria-hidden="true" viewBox="0 0 16 16" fill="none">
                    <path d="m4 6 4 4 4-4" />
                  </svg>
                </li>
              ))}
            </ol>
          </div>
          <p className="preview-footnote">
            Illustrative sample · Your project begins with your own idea.
          </p>
        </div>
      </section>

      <footer className="page-footer">
        <span>Excelsior</span>
        <span>Local knowledge, ready to grow.</span>
      </footer>
    </main>
  );
}
