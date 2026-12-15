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
import Image from "next/image";
import { CopyEmail } from "./components/CopyEmail";
import { GitHubActivity } from "./components/GitHubActivity";
import { Interactions } from "./components/Interactions";
import { Logo } from "./components/Logo";
import { ProjectDiagram } from "./components/ProjectDiagram";
import { ScrollReveal } from "./components/ScrollReveal";
import { Terminal } from "./components/Terminal";
import { ThemeToggle } from "./components/ThemeToggle";
import { Toaster } from "./components/Toaster";

// The GitHub section refreshes once a day; the rest of the page is static.
export const revalidate = 86400;

function ExternalLink({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <a href={href} className={className} target="_blank" rel="noreferrer">
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

// How many places each tool appears, for the hover tracing hint.
const toolUses = new Map<string, number>();
for (const tools of [...capabilities, ...experience, ...projects].map((item) => item.tools)) {
  for (const tool of tools) toolUses.set(tool.toLowerCase(), (toolUses.get(tool.toLowerCase()) ?? 0) + 1);
}

function ToolList({ tools, label }: { tools: string[]; label: string }) {
  return (
    <ul className="tools" aria-label={label}>
      {tools.map((tool) => {
        const uses = toolUses.get(tool.toLowerCase()) ?? 1;
        return (
          <li key={tool} data-tool={tool.toLowerCase()} data-uses={uses > 1 ? `Used in ${uses} places` : undefined}>
            {tool}
          </li>
        );
      })}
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
          <a className="wordmark" href="#top" aria-label={`${profile.name}, back to top`}>
            <Logo />
            <span>{profile.name}</span>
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
            Resume
          </a>
        </div>
      </header>

      <main id="main">
        <section className="hero container" id="top" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="hero-greeting reveal" style={step(0)}>
              {hero.greeting}
            </p>
            <h1 id="hero-title">
              <span className="hero-role reveal" style={step(1)}>
                {hero.role}
              </span>
              <span className="hero-domains reveal" style={step(2)}>
                <span className="gradient-text">
                  {hero.domains.slice(0, -1).join(", ")} &amp; {hero.domains[hero.domains.length - 1]}
                </span>
              </span>
            </h1>
            <p className="hero-summary reveal" style={step(3)}>
              {hero.summary}
            </p>
            <div className="hero-actions reveal" style={step(4)}>
              <a className="button" href={profile.resume} download>
                Download resume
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

          <div className="hero-visual reveal" style={step(5)}>
            <Terminal lines={hero.terminal} title="joshua@triplejw: ~" />
            {profile.availability && (
              <p className="availability">
                <span className="availability-dot" aria-hidden="true" />
                {profile.availability}
              </p>
            )}
          </div>
        </section>

        <section className="section container" id="skills" aria-labelledby="skills-title">
          <div className="section-head" data-reveal>
            <h2 id="skills-title">What I work on</h2>
            <p>The tools I use day to day, and what I use them for.</p>
          </div>
          <div className="capabilities">
            {capabilities.map((item, index) => (
              <article className="capability" key={item.title} data-reveal style={step(index)}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
                <ToolList tools={item.tools} label={`Tools for ${item.title}`} />
              </article>
            ))}
          </div>
          <p className="languages" data-reveal>
            <span>Languages</span>
            {languages.join(", ")}
          </p>
        </section>

        <section className="section container" id="experience" aria-labelledby="experience-title">
          <div className="section-head" data-reveal>
            <h2 id="experience-title">Experience</h2>
          </div>
          <ol className="timeline">
            {experience.map((role, index) => (
              <li
                className={index === 0 ? "timeline-item is-current" : "timeline-item"}
                key={`${role.title}-${role.period}`}
                data-reveal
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
          <div className="section-head" data-reveal>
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
            {projects.map((project, index) => (
              <li className="project" key={project.name} data-reveal style={step(index % 2)}>
                <div className={project.visual.kind === "diagram" ? "project-visual is-diagram" : "project-visual"}>
                  {project.visual.kind === "image" ? (
                    <Image
                      src={project.visual.src}
                      width={project.visual.width}
                      height={project.visual.height}
                      alt={project.visual.alt}
                      sizes="(max-width: 720px) 100vw, 540px"
                    />
                  ) : (
                    <ProjectDiagram name={project.visual.diagram} label={project.visual.alt} />
                  )}
                </div>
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

        <GitHubActivity step={step} />

        <section className="section container" aria-labelledby="education-title">
          <div className="section-head" data-reveal>
            <h2 id="education-title">Education and credentials</h2>
          </div>
          <div className="education">
            <div className="education-item" data-reveal style={step(0)}>
              <p className="kind">Degree</p>
              <h3>{education.degree}</h3>
              <p>{education.school}</p>
              <p className="muted">{education.period}</p>
            </div>
            {credentials.map((item, index) => (
              <div className="education-item" key={item.title} data-reveal style={step(index + 1)}>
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
            <div className="contact-panel" data-reveal>
              <h2 id="contact-title">Let&apos;s talk</h2>
              <p>
                Happy to hear about roles, projects or questions about my work. Email is the quickest way to reach me.
              </p>
              <p className="contact-email-row">
                <a className="contact-email" href={`mailto:${profile.email}`}>
                  {profile.email}
                </a>
                <CopyEmail email={profile.email} />
              </p>
              <ul className="contact-links">
                <li><ExternalLink className="text-link" href={profile.linkedin}>LinkedIn</ExternalLink></li>
                <li><ExternalLink className="text-link" href={profile.github}>GitHub</ExternalLink></li>
                <li><a className="text-link" href={profile.resume} download>Download resume (PDF)</a></li>
              </ul>
            </div>
          </div>
        </section>
      </main>

      <ScrollReveal />
      <Interactions />
      <Toaster />

      <footer className="site-footer container">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <p>{profile.location}</p>
      </footer>
    </>
  );
}
