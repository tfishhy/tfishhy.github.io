import { FaGithub } from 'react-icons/fa'
import Tags from './Tags.jsx'

function ProjectCard({ project }) {
  return (
    <a
      href={project.github}
      target="_blank"
      rel="noreferrer"
      className={`project-card group${project.featured ? ' project-card--featured' : ''}`}
      aria-label={`Open ${project.name} on GitHub`}
    >
      <div className="project-card-topline">
        <div className="project-card-title">{project.name}</div>
        <FaGithub className="project-card-icon" />
      </div>
      <p className="project-card-desc">{project.description}</p>
      {project.tags?.length ? (
        <p className="project-card-stack">{project.tags.join(' · ')}</p>
      ) : null}
      <Tags items={project.competencies} className="project-card-comp" />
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
      competencies: ['Use of Engineering Tools', 'Design'],
      featured: true,
      description:
        'Scrapes 6 finance subreddits, merges the sentiment with Yahoo Finance data, and runs a 4-stage Claude AI pipeline that narrows 239 tickers to 8 daily picks.',
      tags: ['Node.js', 'React', 'Claude AI', 'SQLite', 'Tailwind'],
      github: 'https://github.com/tfishhy/Undervalued',
    },
    {
      name: 'BuildyAI',
      competencies: ['Design', 'Individual and Teamwork'],
      description: (
        <>
          A hands-free voice assistant that reads furniture manuals with Claude Vision and narrates
          each assembly step, built in under 3 hours for the{' '}
          <strong className="font-semibold">Toronto Tech Week × Cursor Hackathon</strong>.
        </>
      ),
      tags: ['Voice UX', 'React', 'Hackathon'],
      github: 'https://github.com/tfishhy/BuildyAI',
    },
    {
      name: 'CineplexDatabase',
      competencies: ['Knowledge Base for Engineering', 'Design'],
      description:
        'A course project: a normalized SQL Server schema with 15+ tables for a 5-theatre cinema booking system, plus T-SQL reports and a custom delete trigger.',
      tags: ['SQL', 'Database Design', 'Coursework'],
      github: 'https://github.com/tfishhy/CineplexDatabase',
    },
    {
      name: 'SunsetFinder',
      competencies: ['Problem Analysis', 'Use of Engineering Tools'],
      description:
        'A small location-based tool that estimates sunset quality and helps you plan the best time to step outside.',
      tags: ['Location', 'Forecasting', 'Utility'],
      github: 'https://github.com/tfishhy/SunsetFindr',
    },
    {
      name: 'Sneaky-Seats',
      competencies: ['Investigation', 'Use of Engineering Tools'],
      description:
        'A full-stack experiment for finding empty seats in theaters, combining scraping-style inputs with a usable front-end.',
      tags: ['Full Stack', 'Scraping', 'Frontend'],
      github: 'https://github.com/tfishhy/Sneaky-Seats',
    },
  ]

  return (
    <section id="work" className="section">
      <h2 className="section-heading">Projects</h2>
      <div className="project-grid">
        {projects.map((p) => (
          <ProjectCard key={p.name} project={p} />
        ))}
      </div>
    </section>
  )
}
