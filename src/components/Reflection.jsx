// Short reflection used under every artifact, task and project. Empty rows are skipped.
export default function Reflection({ did, relate, learned, goal, critique, className = '' }) {
  const rows = [
    ['What I did', did],
    ['How it connects', relate],
    ['What I learned', learned],
    ['Link to my goals', goal],
    ['Critique', critique],
  ].filter(([, text]) => text)

  return (
    <dl className={`reflection ${className}`}>
      {rows.map(([label, text]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{text}</dd>
        </div>
      ))}
    </dl>
  )
}
