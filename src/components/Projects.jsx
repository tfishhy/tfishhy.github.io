import { FaGithub } from 'react-icons/fa'

function ProjectCard({ project }) {
  return (
    <a
      href={project.github}
      target="_blank"
      rel="noreferrer"
      className={`project-card group${project.featured ? ' project-card--featured' : ''}`}
      style={{ '--project-accent': project.accent }}
      aria-label={`Open ${project.name} on GitHub`}
    >
      {project.featured ? <div className="project-card-badge">featured build</div> : null}
      <div className="project-card-topline">
        <div className="project-card-title">{project.name}</div>
        <FaGithub className="project-card-icon" />
      </div>
      <p className="project-card-desc">{project.description}</p>
      {project.tags?.length ? (
        <div className="project-card-tags">
          {project.tags.map((tag) => (
            <span key={tag} className="project-card-tag">
              {tag}
            </span>
          ))}
        </div>
      ) : null}
      <div className="project-card-footer">
        <span>View on GitHub</span>
        <span className="project-card-arrow" aria-hidden="true">
          →
        </span>
      </div>
    </a>
  )
}

export default function Projects() {
  const projects = [
    {
      name: 'Undervalued',
      featured: true,
      description:
        'A Reddit stock sentiment scanner that scrapes finance subreddits twice daily, enriches tickers with Yahoo Finance market data, and uses Claude AI to surface the stocks worth paying attention to.',
      tags: ['Node.js', 'React', 'Claude AI', 'SQLite', 'Tailwind'],
      accent: 'var(--accent-blue)',
      github: 'https://github.com/tfishhy/Undervalued',
    },
    {
      name: 'BuildyAI',
      description: (
        <>
          A hands-free voice assistant that finds assembly instructions and walks you through every
          step, built for the{' '}
          <strong className="font-semibold">Toronto Tech Week × Cursor Hackathon</strong>.
        </>
      ),
      tags: ['Voice UX', 'React', 'Hackathon'],
      accent: 'var(--accent-teal)',
      github: 'https://github.com/tfishhy/BuildyAI',
    },
    {
      name: 'CineplexDatabase',
      description:
        'A database systems course project: schema design, queries, and the structure behind an e-commerce-style application.',
      tags: ['SQL', 'Database Design', 'Coursework'],
      accent: 'var(--accent-violet)',
      github: 'https://github.com/tfishhy/CineplexDatabase',
    },
    {
      name: 'SunsetFinder',
      description:
        'A small location-based tool that estimates sunset quality and helps you plan the best time to step outside.',
      tags: ['Location', 'Forecasting', 'Utility'],
      accent: 'var(--accent-amber)',
      github: 'https://github.com/tfishhy/SunsetFindr',
    },
    {
      name: 'Sneaky-Seats',
      description:
        'A full-stack experiment for finding empty seats in theaters, combining scraping-style inputs with a usable front-end.',
      tags: ['Full Stack', 'Scraping', 'Frontend'],
      accent: 'var(--accent-rose)',
      github: 'https://github.com/tfishhy/Sneaky-Seats',
    },
  ]

  return (
    <section id="work">
      <h2 className="section-heading">projects</h2>
      <div className="mt-4 project-grid">
        {projects.map((p) => (
          <ProjectCard key={p.name} project={p} />
        ))}
      </div>
    </section>
  )
}
