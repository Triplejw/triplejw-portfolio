import {
  currentRole,
  earlierRoles,
  education,
  featuredProject,
  hero,
  profile,
  projects,
  publication,
  skills,
} from "./content";
import { TrackMap } from "./components/TrackMap";

function ExternalLink({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <a href={href} className={className} target="_blank" rel="noreferrer">
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className="site-header">
        <div className="container header-inner">
          <a className="wordmark" href="#top">
            Joshua JJ Wonder
          </a>
          <nav aria-label="Sections">
            <ul className="nav-links">
              <li><a href="#experience">Experience</a></li>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#skills">Skills</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </nav>
          <a className="button button-small" href={profile.resume} download>
            Résumé
          </a>
        </div>
      </header>

      <main id="main">
        <section className="hero container" id="top" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="hero-name">
              {profile.name}, {profile.role.toLowerCase()} in {profile.location}
            </p>
            <h1 id="hero-title">
              {hero.headline[0]}
              <span className="nowrap">{hero.headline[1]}</span>
              {hero.headline[2]}
            </h1>
            <p className="hero-intro">{hero.intro}</p>
            <p className="hero-stack">{hero.stack}</p>
            <div className="hero-actions">
              <a className="button" href={`mailto:${profile.email}`}>
                Email me
              </a>
              <ExternalLink className="button button-quiet" href={profile.github}>
                GitHub
              </ExternalLink>
              <ExternalLink className="text-link" href={profile.linkedin}>
                LinkedIn
              </ExternalLink>
            </div>
            <p className="availability">
              <span className="availability-dot" aria-hidden="true" />
              {profile.availability}
            </p>
          </div>
          <TrackMap />
        </section>

        <section className="section container" id="experience" aria-labelledby="experience-title">
          <h2 id="experience-title" className="section-title">Experience</h2>

          <ol className="timeline">
            <li className="timeline-item is-current">
              <article className="role" aria-labelledby="role-current">
                <header className="role-header">
                  <div>
                    <h3 id="role-current">{currentRole.title}</h3>
                    <p className="role-org">
                      {currentRole.company}, working on {currentRole.product}
                    </p>
                  </div>
                  <p className="role-period">
                    {currentRole.period}
                    <span>{currentRole.place}</span>
                  </p>
                </header>

                <p className="role-context">{currentRole.context}</p>

                <dl className="facts">
                  {currentRole.facts.map((fact) => (
                    <div key={fact.label}>
                      <dt>{fact.label}</dt>
                      <dd>{fact.value}</dd>
                    </div>
                  ))}
                </dl>

                <div className="areas">
                  {currentRole.areas.map((area) => (
                    <section className="area" key={area.title} aria-labelledby={`area-${area.title}`}>
                      <h4 id={`area-${area.title}`}>{area.title}</h4>
                      <p className="area-summary">{area.summary}</p>
                      <ul>
                        {area.points.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    </section>
                  ))}
                </div>

                <p className="role-stack">
                  <span>Stack</span>
                  {currentRole.stack.join(", ")}
                </p>
              </article>
            </li>

            {earlierRoles.map((role) => (
              <li className="timeline-item" key={role.title}>
                <article className="role role-compact" aria-labelledby={`role-${role.period}`}>
                  <header className="role-header">
                    <div>
                      <h3 id={`role-${role.period}`}>{role.title}</h3>
                      <p className="role-org">{role.company}, remote</p>
                    </div>
                    <p className="role-period">{role.period}</p>
                  </header>
                  <p className="role-context">
                    {role.summary}{" "}
                    <ExternalLink className="text-link" href={role.href}>
                      View the code
                    </ExternalLink>
                  </p>
                </article>
              </li>
            ))}
          </ol>
        </section>

        <section className="section container" id="projects" aria-labelledby="projects-title">
          <h2 id="projects-title" className="section-title">Projects</h2>

          <article className="featured" aria-labelledby="featured-title">
            <div className="featured-main">
              <h3 id="featured-title">{featuredProject.name}</h3>
              <p className="featured-tagline">{featuredProject.tagline}</p>
              <p>{featuredProject.description}</p>
              <p className="featured-outcome">{featuredProject.outcome}</p>
            </div>
            <aside className="featured-side">
              <h4>Built with</h4>
              <ul className="stack-list">
                {featuredProject.stack.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className="featured-links">
                <ExternalLink className="button button-quiet" href={featuredProject.code}>
                  Code on GitHub
                </ExternalLink>
                <ExternalLink className="text-link" href={featuredProject.paper}>
                  Read the IEEE paper
                </ExternalLink>
              </div>
            </aside>
          </article>

          <ul className="project-list">
            {projects.map((project) => (
              <li key={project.name} className="project">
                <h3>
                  <ExternalLink href={project.href}>{project.name}</ExternalLink>
                </h3>
                <p>{project.description}</p>
                <p className="project-stack">{project.stack.join(", ")}</p>
              </li>
            ))}
          </ul>

          <p className="more-link">
            Smaller experiments, including a React Native Bible app and a GTK credit calculator, are on{" "}
            <ExternalLink className="text-link" href={`${profile.github}?tab=repositories`}>
              GitHub
            </ExternalLink>
            .
          </p>
        </section>

        <section className="section container" id="skills" aria-labelledby="skills-title">
          <h2 id="skills-title" className="section-title">Skills</h2>
          <div className="skills">
            {skills.map((skill) => (
              <section key={skill.group} aria-labelledby={`skill-${skill.group}`}>
                <h3 id={`skill-${skill.group}`}>{skill.group}</h3>
                <ul>
                  {skill.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </section>

        <section className="section container" aria-labelledby="education-title">
          <h2 id="education-title" className="section-title">Education and research</h2>
          <div className="education">
            <div>
              <h3>{education.degree}</h3>
              <p>{education.school}</p>
              <p className="muted">{education.period}</p>
            </div>
            <div>
              <h3>{publication.title}</h3>
              <p>{publication.venue}</p>
              <p>
                <ExternalLink className="text-link" href={publication.href}>
                  DOI 10.1109/AIMLA67915.2026.11522309
                </ExternalLink>
              </p>
            </div>
          </div>
        </section>

        <section className="contact" id="contact" aria-labelledby="contact-title">
          <div className="container contact-inner">
            <h2 id="contact-title">Hiring a backend developer?</h2>
            <p>
              Email is the fastest way to reach me. I work remotely from Chennai, on India Standard Time.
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
        </section>
      </main>

      <footer className="site-footer container">
        <p>© 2026 {profile.name}</p>
        <p>{profile.location}</p>
      </footer>
    </>
  );
}
