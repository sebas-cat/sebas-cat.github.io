import type { ReactNode } from 'react'

interface SectionProps {
  id: string
  title: string
  index: number
  className?: string
  children: ReactNode
}

const pad = (n: number) => String(n).padStart(2, '0')

// Every page section shares this heading: a small mono label like "(04) PROJECTS".
// The number is aria-hidden, so screen readers announce the heading as just "Projects".
const Section = ({ id, title, index, className, children }: SectionProps) => {
  return (
    <section id={id} className={className}>
      <h2 className="label">
        <span aria-hidden="true">({pad(index)})</span>{' '}
        {title}
      </h2>
      {children}
    </section>
  )
}

export default Section
