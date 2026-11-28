import { FaGithub } from 'react-icons/fa'
import { FiArrowDownRight, FiArrowRight, FiLock } from 'react-icons/fi'
import Tags from './Tags.jsx'

// link: { href, label, external }. With no link the card is not clickable.
function ProjectCard({ project }) {
  const { link } = project
  const Tag = link ? 'a' : 'div'
  const linkProps = link
    ? {
        href: link.href,
        ...(link.external ? { target: '_blank', rel: 'noreferrer' } : {}),
        'aria-label': `${project.name}: ${link.label}`,
      }
    : {}
  const Icon = !link ? FiLock : link.external ? FaGithub : FiArrowDownRight

  return (
    <Tag
      {...linkProps}
      className={`project-card group${project.featured ? ' project-card--featured' : ''}${
        link ? '' : ' project-card--static'
      }`}
    >
      <div className="project-card-topline">
        <h3 className="project-card-title">{project.name}</h3>
        <Icon className="project-card-icon" aria-hidden="true" />
      </div>
      <p className="project-card-role">
        {project.kind} · {project.role}
      </p>
      <p className="project-card-desc">{project.description}</p>
      <p className="project-card-stack">{project.stack.join(' · ')}</p>
      <div className="project-card-comp">
        <Tags items={project.competencies} />
        <p className="project-card-why">{project.why}</p>
      </div>
      <div className="project-card-footer">
        <span>{link ? link.label : project.noLinkNote}</span>
        {link ? <FiArrowRight className="project-card-arrow" aria-hidden="true" /> : null}
      </div>
    </Tag>
  )
}

const gh = (repo) => ({
  href: `https://github.com/tfishhy/${repo}`,
  label: 'View code on GitHub',
  external: true,
})

const projects = [
  {
    name: 'PhotoAI',
    featured: true,
    kind: 'Co-op project, Government of Ontario',
    role: 'Full-stack developer',
    description:
      'Ontario’s first AI-powered service for renewing your ID photo and signature online.',
    stack: ['React', 'TypeScript', 'FastAPI', 'TensorFlow'],
    competencies: ['Use of Engineering Tools', 'Impact of Engineering on Society'],
    why: 'I worked across the front end, APIs and AI models on a service built for millions of Ontarians.',
    link: { href: '#coop', label: 'Read more in my work portfolio', external: false },
  },
  {
    name: 'Prompt Injection Firewall',
    kind: 'Personal project',
    role: 'Designer and developer',
    description:
      'A security layer that sits between AI agents and their tools and blocks malicious instructions hidden in the data they read.',
    stack: ['FastAPI', 'Hugging Face', 'Next.js'],
    competencies: ['Problem Analysis', 'Design'],
    why: 'Blocking attacks without blocking real requests.',
    noLinkNote: 'Code available on request',
  },
  {
    name: 'Undervalued',
    kind: 'Personal project',
    role: 'Designer and developer',
    description:
      'A stock discovery tool that reads finance subreddits and market data, then uses AI to pick a few stocks worth a closer look each day.',
    stack: ['React', 'Node.js', 'Claude API'],
    competencies: ['Use of Engineering Tools', 'Design'],
    why: 'Scraping, APIs, a database and AI in one system.',
    link: gh('Undervalued'),
  },
  {
    name: 'BuildyAI',
    kind: 'Hackathon project',
    role: 'Full-stack developer',
    description:
      'A hands-free voice assistant that reads furniture manuals and talks you through each assembly step.',
    stack: ['React', 'Node.js', 'Claude API'],
    competencies: ['Design', 'Individual and Teamwork'],
    why: 'A voice-first design, built fast as a team.',
    link: gh('BuildyAI'),
  },
  {
    name: 'CineplexDatabase',
    kind: 'Course group project',
    role: 'Database designer',
    description: 'A cinema chain’s booking and loyalty database.',
    stack: ['SQL Server', 'T-SQL'],
    competencies: ['Knowledge Base for Engineering', 'Individual and Teamwork'],
    why: 'Course database design, built as a group.',
    link: gh('CineplexDatabase'),
  },
]

export default function Projects() {
  return (
    <section id="work" className="section">
      <h2 className="section-heading">Projects</h2>
      <p className="section-lede">Co-op, personal, hackathon and course work.</p>
      <div className="project-grid mt-8">
        {projects.map((p) => (
          <ProjectCard key={p.name} project={p} />
        ))}
      </div>
    </section>
  )
}
