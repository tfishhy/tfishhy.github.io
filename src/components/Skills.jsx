const groups = [
  { label: 'Languages', items: ['JavaScript', 'TypeScript', 'Python', 'C', 'SQL'] },
  {
    label: 'Web and data',
    items: ['React', 'Next.js', 'Node.js', 'Tailwind CSS', 'PostgreSQL', 'MongoDB', 'Docker', 'Git'],
  },
  { label: 'Security', items: ['Networking', 'Wireshark', 'Metasploit'] },
]

export default function Skills() {
  return (
    <section id="skills" className="section">
      <h2 className="section-heading">Skills</h2>
      <dl className="skill-groups">
        {groups.map((g) => (
          <div key={g.label}>
            <dt>{g.label}</dt>
            <dd>
              <ul className="chip-row">
                {g.items.map((s) => (
                  <li key={s} className="chip">
                    {s}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-6 text-sm text-[color:var(--muted)]">
        Spoken languages: English (native) · Polish (A1)
      </p>
    </section>
  )
}
