function Entry({ title, meta, points }) {
  return (
    <article className="entry">
      <div className="entry-head">
        <h4 className="entry-title">{title}</h4>
        <p className="entry-meta">{meta}</p>
      </div>
      <ul className="entry-points">
        {points.map((p) => {
          const m = p.match(/^(Skills|Result):\s*(.*)$/)
          return (
            <li key={p}>
              {m ? (
                <>
                  <strong className="point-label">{m[1]}:</strong> {m[2]}
                </>
              ) : (
                p
              )}
            </li>
          )
        })}
      </ul>
    </article>
  )
}

export default function Career() {
  return (
    <section id="career" className="section">
      <h2 className="section-heading">Career</h2>

      <h3 id="education" className="subheading">Education</h3>
      <div className="entry-list">
        <Entry
          title="Bachelor of Arts in Cybersecurity"
          meta="York University · Sep 2023 to Feb 2028 (expected)"
          points={[
            'Coursework: Applied Cryptography, Computer Security, Computer Networks',
            'Also: Operating Systems, Database Systems, Data Structures and Algorithms',
          ]}
        />
        <Entry
          title="Ontario Secondary School Diploma"
          meta="Ontario, Canada"
          points={['Completed before starting at York University in September 2023']}
        />
      </div>

      <h3 id="experience" className="subheading">Experience</h3>
      <div className="entry-list">
        <Entry
          title="Full Stack Technical Developer (co-op)"
          meta="Ontario Public Service · Sep 2026 to present"
          points={[
            'Built full-stack web features in React and JavaScript',
            'Trained AI models as part of the team’s AI work',
            'Skills: React, JavaScript, full-stack development, AI model training',
            'Result: delivered features and trained models for the team’s AI work',
          ]}
        />
        <Entry
          title="Store Supervisor"
          meta="West49 / Thrifty's · Jun 2022 to Sep 2024 · Brampton, ON"
          points={[
            'Cut new-hire onboarding time by 15% with POS training documentation',
            'Cut recurring POS outages by about 30% with repeatable troubleshooting',
            'Skills: leadership, training, problem solving',
          ]}
        />
        <Entry
          title="Customer Service Representative"
          meta="Rozi Renovations · Jan 2022 to present · Toronto, ON"
          points={[
            'Kept a 95% customer satisfaction rate managing records and invoices',
            'Cut client back-and-forth by about 25% with plain-language summaries',
            'Skills: communication, organization',
          ]}
        />
      </div>
      <p className="career-note">
        <strong>Training and activities:</strong> Toronto Tech Week x Cursor Hackathon (2026) ·
        Google Developer Student Club member since February 2025
      </p>
    </section>
  )
}
