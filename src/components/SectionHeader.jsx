export default function SectionHeader({
  eyebrow,
  titlePrefix,
  titleAccent,
  titleSuffix = '',
  subtitle,
  as = 'h1',
}) {
  const HeadingTag = as

  return (
    <header className="section-header">
      {eyebrow && (
        <div className="eyebrow-pill">
          <span className="eyebrow-dot" aria-hidden="true" />
          <span>{eyebrow}</span>
        </div>
      )}
      <HeadingTag className="section-title">
        {titlePrefix}{' '}
        <span className="gradient-text">{titleAccent}</span>
        {titleSuffix ? ` ${titleSuffix}` : ''}
      </HeadingTag>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </header>
  )
}
