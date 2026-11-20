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
