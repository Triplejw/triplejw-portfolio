import {
  capabilities,
  credentials,
  education,
  experience,
  hero,
  languages,
  profile,
  projects,
} from "./content";
import { ThemeToggle } from "./components/ThemeToggle";

function ExternalLink({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <a href={href} className={className} target="_blank" rel="noreferrer">
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

function ToolList({ tools, label }: { tools: string[]; label: string }) {
  return (
    <ul className="tools" aria-label={label}>
      {tools.map((tool) => (
        <li key={tool}>{tool}</li>
      ))}
    </ul>
  );
}

const step = (i: number) => ({ "--i": i }) as React.CSSProperties;

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className="site-header">
        <div className="container header-inner">
          <a className="wordmark" href="#top">
            {profile.name}
          </a>
          <nav aria-label="Sections">
            <ul className="nav-links">
              <li><a href="#skills">Skills</a></li>
              <li><a href="#experience">Experience</a></li>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </nav>
          <ThemeToggle />
          <a className="button button-small" href={profile.resume} download>
            Résumé
          </a>
        </div>
      </header>

      <main id="main">
        <section className="hero container" id="top" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="hero-name reveal" style={step(0)}>
              {profile.name}, {profile.role.toLowerCase()}
            </p>
            <h1 id="hero-title" className="reveal" style={step(1)}>
              {hero.headline}
            </h1>
            <p className="hero-summary reveal" style={step(2)}>
              {hero.summary}
            </p>
            <div className="hero-actions reveal" style={step(3)}>
              <a className="button" href={profile.resume} download>
                Download résumé
              </a>
              <a className="button button-quiet" href={`mailto:${profile.email}`}>
                Email me
              </a>
              <ExternalLink className="text-link" href={profile.github}>
                GitHub
              </ExternalLink>
              <ExternalLink className="text-link" href={profile.linkedin}>
                LinkedIn
              </ExternalLink>
            </div>
          </div>

          <aside className="glance reveal" style={step(4)} aria-label="At a glance">
            <dl>
              {hero.glance.map((item) => (
                <div key={item.label}>
                  <dt>{item.label}</dt>
                  <dd>{item.value}</dd>
                </div>
              ))}
            </dl>
            {profile.availability && (
              <p className="availability">
                <span className="availability-dot" aria-hidden="true" />
                {profile.availability}
              </p>
            )}
          </aside>
        </section>

        <section className="section container" id="skills" aria-labelledby="skills-title">
          <div className="section-head">
            <h2 id="skills-title">What I work on</h2>
            <p>The tools I use day to day, and what I use them for.</p>
          </div>
          <div className="capabilities">
            {capabilities.map((item) => (
              <article className="capability" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
                <ToolList tools={item.tools} label={`Tools for ${item.title}`} />
              </article>
            ))}
          </div>
          <p className="languages">
            <span>Languages</span>
            {languages.join(", ")}
          </p>
        </section>

        <section className="section container" id="experience" aria-labelledby="experience-title">
          <div className="section-head">
            <h2 id="experience-title">Experience</h2>
          </div>
          <ol className="timeline">
            {experience.map((role, index) => (
              <li
                className={index === 0 ? "timeline-item is-current" : "timeline-item"}
                key={`${role.title}-${role.period}`}
              >
                <article className="role">
                  <header className="role-header">
                    <div>
                      <h3>{role.title}</h3>
                      <p className="role-org">{role.company}</p>
                    </div>
                    <p className="role-period">{role.period}</p>
                  </header>
                  <p className="role-summary">{role.summary}</p>
                  <ul className="role-points">
                    {role.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <ToolList tools={role.tools} label={`Tools used as ${role.title}`} />
                </article>
              </li>
            ))}
          </ol>
        </section>

        <section className="section container" id="projects" aria-labelledby="projects-title">
          <div className="section-head">
            <h2 id="projects-title">Projects</h2>
            <p>
              Things I have built outside work. More on{" "}
              <ExternalLink className="text-link" href={`${profile.github}?tab=repositories`}>
                GitHub
              </ExternalLink>
              .
            </p>
          </div>
          <ul className="projects">
            {projects.map((project) => (
              <li className="project" key={project.name}>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <ToolList tools={project.tools} label={`Built with, ${project.name}`} />
                <p className="project-links">
                  {project.links.map((link) => (
                    <ExternalLink key={link.label} className="text-link" href={link.href}>
                      {link.label}
                    </ExternalLink>
                  ))}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section className="section container" aria-labelledby="education-title">
          <div className="section-head">
            <h2 id="education-title">Education and credentials</h2>
          </div>
          <div className="education">
            <div className="education-item">
              <p className="kind">Degree</p>
              <h3>{education.degree}</h3>
              <p>{education.school}</p>
              <p className="muted">{education.period}</p>
            </div>
            {credentials.map((item) => (
              <div className="education-item" key={item.title}>
                <p className="kind">{item.kind}</p>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
                {item.href && (
                  <p>
                    <ExternalLink className="text-link" href={item.href}>
                      View publication
                    </ExternalLink>
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>

        <section className="contact" id="contact" aria-labelledby="contact-title">
          <div className="container">
            <div className="contact-panel">
              <h2 id="contact-title">Let&apos;s talk</h2>
              <p>
                Happy to hear about roles, projects or questions about my work. Email is the quickest way to reach me.
              </p>
              <a className="contact-email" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
              <ul className="contact-links">
                <li><ExternalLink className="text-link" href={profile.linkedin}>LinkedIn</ExternalLink></li>
                <li><ExternalLink className="text-link" href={profile.github}>GitHub</ExternalLink></li>
                <li><a className="text-link" href={profile.resume} download>Download résumé (PDF)</a></li>
              </ul>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer container">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <p>{profile.location}</p>
      </footer>
    </>
  );
}
