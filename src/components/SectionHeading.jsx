export default function SectionHeading({ index, title }) {
  return (
    <div className="section-head">
      <span className="section-index">{index}</span>
      <h2 className="section-title">{title}</h2>
      <span className="section-line" />
    </div>
  )
}
