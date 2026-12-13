export default function SectionHeader({ index, label, title }) {
  return (
    <header className="section-head reveal">
      <p className="section-tag">
        <span className="section-index">/{index}</span>
        {label}
      </p>
      <h2 className="section-title">{title}</h2>
    </header>
  )
}
