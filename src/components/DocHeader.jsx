import SocialLinks from './SocialLinks.jsx'

export default function DocHeader() {
  return (
    <header className="hero">
      <img
        src="/ecco.jpg"
        alt="Lucas Bigas"
        className="hero-photo"
        width="120"
        height="120"
      />
      <div className="hero-text">
        <h1 className="hero-name">Lucas Bigas</h1>
        <p className="hero-tagline">Cybersecurity student and full-stack developer</p>
        <p className="hero-meta">
          <a className="text-link" href="https://www.yorku.ca/" target="_blank" rel="noreferrer">
            York University
          </a>{' '}
          · Co-op with the Government of Ontario · Toronto, ON
        </p>
        <p className="hero-intro">
          I build full-stack apps in React and Node, design SQL databases, and study how systems
          fail so I can make them stronger. Open to co-op, internship and full-stack or security
          roles.
        </p>
        <p className="hero-intro">
          This site is for co-op employers and recruiters. Here you will find my experience, my
          goals, my best projects and what I learned from each one.
        </p>
        <SocialLinks />
      </div>
    </header>
  )
}
