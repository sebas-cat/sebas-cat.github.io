import { projects } from './data/projects'
import ProjectCard from './components/ProjectCard'
import WebHero from './components/webHero'
import { experience } from './data/experience'
import ExperienceItem from './components/ExperienceItem'
import { certs } from './data/certs'
import CertsGroup from './components/CertsGroup'
import Section from './components/Section'

interface NavigationItem {
  label: string
  href: string
}

const navigationItems: NavigationItem[] = [
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Certs", href: "#certs" },
  { label: "Contact", href: "#contact" },
]

const App = () => {
  return (
    <div>
      <nav>
        <ul>
          {navigationItems.map((item) => (
            <li key={item.href}>
              <a href={item.href}>{item.label}</a>
            </li>
          ))}
        </ul>
      </nav>

      <main>
        <WebHero />

        <Section id="about" title="About" index={1} className="section--about">
          <p>
            I graduated from Saint Anthony High School and then from ULACIT, where I earned my
            Computer Science degree with honors. I have one year of experience in engineering and
            IT, and right now I'm learning Mandarin.
          </p>
          <div className="block">
            <h3 className="label">Languages</h3>
            <ul className="stack-list">
              <li>Spanish — Native</li>
              <li>English — Bilingual (<a href='https://etscertificate.engdis.com/certificate/455a08f4-4c77-487c-89f4-23a92da28b56'>TOEIC 980/990</a>)</li>
              <li>French — Basic</li>
              <li>Mandarin — Learning</li>
            </ul>
          </div>
        </Section>

        <Section id="education" title="Education" index={2} className="section--third">
          <article>
            <h3>Computer Science</h3>
            <p>ULACIT</p>
            <p>Honors degree</p>
            <p className='hud'>Graduation / December 2026</p>
          </article>
        </Section>

        <Section id="experience" title="Experience" index={3} className="section--two-thirds">
          {experience.map((item) => (
            <ExperienceItem key={item.id} experience={item} />
          ))}
        </Section>

        <Section id="projects" title="Projects" index={4}>
          <div className="projects">
            {projects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
        </Section>

        <Section id="certs" title="Credentials" index={5}>
          <CertsGroup
            title="Certifications"
            items={certs.filter((c) => c.kind === 'certification')}
          />
          <CertsGroup
            title="Courses"
            items={certs.filter((c) => c.kind === 'course')}
          />
        </Section>

        <Section id="contact" title="Contact information" index={6} className="section--inverse">
          <ul className="link-rows">
            <li>
              <a href='mailto:sebastian.vargas.carva@gmail.com'>
                sebastian.vargas.carva@gmail.com <span aria-hidden="true">↗</span>
              </a>
            </li>
            <li>
              <a href='https://github.com/sebas-cat'>
                GitHub <span aria-hidden="true">↗</span>
              </a>
            </li>
            <li>
              <a href='https://www.linkedin.com/in/sebastian-vargas1/'>
                LinkedIn <span aria-hidden="true">↗</span>
              </a>
            </li>
          </ul>
        </Section>
      </main>
    </div>
  )
}

export default App
