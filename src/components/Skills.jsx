const groups = [
  {
    label: 'Languages',
    items: ['TypeScript', 'JavaScript', 'Python', 'C#', 'Java', 'C', 'C++', 'SQL'],
  },
  {
    label: 'Frontend',
    items: ['React', 'Next.js', 'Vite', 'Tailwind CSS', 'Accessibility (WCAG)'],
  },
  {
    label: 'Backend',
    items: ['Node.js', 'Express', '.NET', 'FastAPI', 'Flask', 'REST APIs', 'Auth'],
  },
  {
    label: 'Cloud and databases',
    items: ['Azure', 'GCP', 'Docker', 'PostgreSQL', 'Redis', 'SQL Server', 'MongoDB'],
  },
  {
    label: 'AI/ML and DevOps',
    items: ['TensorFlow', 'PyTorch', 'scikit-learn', 'Git', 'CI/CD', 'Unit Testing', 'Linux'],
  },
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
