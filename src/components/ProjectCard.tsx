import type {Project } from '../data/projects'
import { useInView } from '../hooks/useInView'

interface ProjectCardProps {
    project: Project
    index: number
}

const ProjectCard = ({project, index}: ProjectCardProps) => {
    const {ref, inView} = useInView<HTMLDivElement>()
    return (
        <div ref={ref} data-reveal data-inview={inView}>
            <article>
                <h3>{project.title}</h3>
            <p className='hud'>
                PROJECT_{String(index + 1).padStart(2, '0')} / STATUS /{' '}
                {project.status === 'in-progress' ? 'IN PROGRESS' : 'COMPLETED'}
            </p>

                {project.summary && <p>{project.summary}</p>}

                {project.stack && <p className="hud">{project.stack.join(' / ')}</p>}

                {!project.summary && project.status === 'in-progress' &&(<p>Write-up in progress.</p>
            )}
                {project.repoUrl && (
                    <a href={project.repoUrl}>{project.title} repository</a>
                    
                )}
            </article>
        </div>


    )
}

export default ProjectCard