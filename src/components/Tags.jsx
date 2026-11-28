// One tag style for every artifact and project. Values are Lassonde undergraduate competencies.
export default function Tags({ items, className = '' }) {
  if (!items?.length) return null
  return (
    <ul className={`tag-list ${className}`} aria-label="Competencies">
      {items.map((t) => (
        <li key={t} className="tag">
          {t}
        </li>
      ))}
    </ul>
  )
}

// Competency tags with a caption explaining why each one applies.
// items: [{ tag: 'Design', why: 'I designed ...' }]
export function TagNotes({ items, className = '' }) {
  if (!items?.length) return null
  return (
    <dl className={`tag-notes ${className}`} aria-label="Competencies and why they apply">
      {items.map(({ tag, why }) => (
        <div key={tag}>
          <dt>
            <span className="tag">{tag}</span>
          </dt>
          <dd>{why}</dd>
        </div>
      ))}
    </dl>
  )
}
