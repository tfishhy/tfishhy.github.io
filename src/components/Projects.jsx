import { FaGithub } from 'react-icons/fa'
import { FiArrowDownRight, FiArrowRight, FiLock } from 'react-icons/fi'
import Reflection from './Reflection.jsx'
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
      <p className="project-card-why">
        <strong className="point-label">Outcome:</strong> {project.outcome}
      </p>
      <div className="project-card-comp">
        <Tags items={project.competencies} />
        <p className="project-card-why">{project.why}</p>
        <Reflection {...project.reflection} className="reflection--card" />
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
    competencies: ['Use of Engineering Tools', 'Impact on Society and the Environment'],
    why: 'I worked across the front end, APIs and AI models on a service built for millions of Ontarians.',
    outcome: 'Invalid submissions dropped by 90%.',
    reflection: {
      did: 'Built screens, APIs and photo checks.',
      relate: 'Engineering ethics: people trust this service with their ID.',
      learned: 'Public services must be both easy to use and hard to fool.',
      goal: 'Combines full-stack work and security, the career I want.',
    },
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
    outcome: 'Blocked 94% of attacks in 500+ tests, with 2% false positives.',
    reflection: {
      did: 'Built a filter that checks AI tool calls.',
      relate: 'Engineering ethics: protecting people from harm they cannot see.',
      learned: 'Security is a balance: block attacks, but let real requests through.',
      goal: 'Builds the security skills I want for my career.',
    },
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
    outcome: 'Narrows 239 tickers to 8 picks a day.',
    reflection: {
      did: 'Built a pipeline that collects, scores and explains stocks.',
      relate: 'Growth mindset: learning new tools by building with them.',
      learned: 'Filtering out noise early makes the AI step more useful.',
      goal: 'Builds my full-stack and problem-solving skills.',
    },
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
    outcome: 'A working voice assistant with step and parts tracking.',
    reflection: {
      did: 'Helped build a hands-free assembly guide.',
      relate: 'EQ: teamwork and adapting under pressure.',
      learned: 'Short deadlines mean building the main feature first.',
      goal: 'Supports my goals to adapt and communicate with a team.',
    },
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
    outcome: 'A finished database design with SQL scripts and sample queries.',
    reflection: {
      did: 'Worked on the data models, tables, sample data and integrity controls.',
      relate: 'EQ: teamwork, since five of us shared one design.',
      learned: 'A clear data model keeps a shared project organized.',
      goal: 'Secure apps start with well-planned data.',
      critique: 'Planning the data model first worked. Setup needs several scripts run in order, so next time I would make it one step. It taught me to think about the next person who uses my work.',
    },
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
