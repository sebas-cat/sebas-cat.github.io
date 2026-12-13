import type { Certs } from '../data/certs'
import { View } from '../hooks/view'

interface CertsGroupProps {
  title: string
  items: Certs[]
}

// Ruled rows: name / issuer / date. On desktop the three line up as columns,
// on phones they stack. No header row needed: each value reads on its own.
const CertsGroup = ({ title, items }: CertsGroupProps) => {
  const { ref, inView } = View<HTMLDivElement>()
  return (
    <div ref={ref} data-reveal data-inview={inView}>
      <div className="block">
        <h3 className="label">{title}</h3>
        <ul className="spec">
          {items.map((item) => (
            <li key={item.id}>
              <span className="spec-name">
                {item.url ? <a href={item.url}>{item.name}</a> : item.name}
              </span>
              <span>{item.issuer}</span>
              {item.date && <span className="hud">{item.date}</span>}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default CertsGroup
