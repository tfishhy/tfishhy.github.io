// Timeline layout: date and place on the left, logo + details on the right.
// To use a real logo, put the image in /public and set `logo: '/file.png'`.
// Without one, a monogram tile with `initials` is shown instead.

// logoScale zooms a logo that has a lot of empty space around it (e.g. a wide wordmark).
function Logo({ logo, logoScale = 1, initials, name }) {
  if (logo) {
    return (
      <span className="tl-logo">
        <img
          src={logo}
          alt={`${name} logo`}
          width="56"
          height="56"
          style={logoScale !== 1 ? { transform: `scale(${logoScale})` } : undefined}
        />
      </span>
    )
  }
  return (
    <span className="tl-logo tl-logo--mono" aria-hidden="true">
      {initials}
    </span>
  )
}

function TimelineItem({ item }) {
  return (
    <li className="tl-item">
      <div className="tl-when">
        {item.date ? <p className="tl-date">{item.date}</p> : null}
        {item.place ? <p className="tl-place">{item.place}</p> : null}
      </div>
      <div className="tl-body">
        <div className="tl-head">
          <Logo
            logo={item.logo}
            logoScale={item.logoScale}
            initials={item.initials}
            name={item.org}
          />
          <div>
            <h4 className="tl-org">{item.org}</h4>
            <p className="tl-role">{item.role}</p>
          </div>
        </div>
        {item.points?.length ? (
          <ul className="tl-points">
            {item.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        ) : null}
        {item.extra}
      </div>
    </li>
  )
}

function Timeline({ title, id, items }) {
  return (
    <div className="tl-group">
      <h3 id={id} className="tl-title">
        {title}
      </h3>
      <ol className="timeline">
        {items.map((item) => (
          <TimelineItem key={item.org + item.role} item={item} />
        ))}
      </ol>
    </div>
  )
}

const education = [
  {
    date: 'Expected May 2028',
    place: 'Toronto, ON',
    org: 'York University',
    initials: 'YU',
    logo: 'https://www.google.com/s2/favicons?domain=yorku.ca&sz=128',
    role: 'Bachelor of Arts in Cybersecurity',
    points: [
      'Relevant coursework: Applied Cryptography, Computer Security, Computer Networks, Operating Systems, Database Systems, Data Structures and Algorithms, Computer Organization, Object-Oriented Programming.',
    ],
  },
  {
    date: 'Jun 2023',
    place: 'Brampton, ON',
    org: 'St. Thomas Aquinas Catholic Secondary School',
    initials: 'STA',
    logo: '/sta.png',
    role: 'Ontario Secondary School Diploma',
  },
]

const experience = [
  {
    date: 'Sep 2026 – Present',
    place: 'Toronto, ON',
    org: 'Government of Ontario',
    initials: 'ON',
    logo: 'https://www.google.com/s2/favicons?domain=ontario.ca&sz=128',
    role: 'Software Developer Intern (co-op)',
    points: [
      'Developed 25+ production features for Ontario’s first AI-powered ID renewal service, letting residents renew their photo and signature online.',
      'Built React/TypeScript screens and Node.js/.NET REST APIs, turning Figma designs into reusable pages with the Ontario Design System.',
      'Implemented layered anti-spoofing that caught 100% of printed photo, screen replay and mask attacks across 50+ QA tests.',
    ],
    extra: (
      <p className="tl-note">
        Details and results are in my{' '}
        <a className="text-link" href="#coop">
          work portfolio
        </a>
        .
      </p>
    ),
  },
  {
    date: 'Jun 2022 – Sep 2024',
    place: 'Toronto, ON',
    org: 'YM Inc. (West49)',
    initials: 'W49',
    logo: '/west49.png',
    logoScale: 1.9,
    role: 'Store Supervisor',
    points: [
      'Grew store sales 15% quarter over quarter by coaching a team of 8+ associates on upselling and loyalty sign-ups, and adjusting promotions from weekly sales reports.',
      'Reduced inventory shrink by 30% with weekly cycle counts, shipment audits and loss-prevention procedures.',
    ],
  },
]

export default function Career() {
  return (
    <section id="career" className="section">
      <h2 className="section-heading">Career</h2>

      <Timeline title="Education" id="education" items={education} />
      <Timeline title="Experience" id="experience" items={experience} />

      <p className="career-note">
        <strong>Activities:</strong> Toronto Tech Week × Cursor Hackathon (2026) · Google
        Developer Student Club (since 2025)
      </p>
    </section>
  )
}
