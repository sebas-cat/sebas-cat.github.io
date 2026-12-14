import type { ReactNode } from 'react'

interface SectionProps {
  id: string
  title: string
  index: number
  className?: string
  children: ReactNode
}

const pad = (n: number) => String(n).padStart(2, '0')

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
