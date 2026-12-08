import { Fragment } from 'react'
import SectionTitle from './SectionTitle'
import ProjectCard from './ProjectCard'
import LiveDemo from './LiveDemo'
import Reveal from './Reveal'
import { useLanguage } from '../i18n/LanguageContext'

const IDEVIA_URL = 'https://idevia.missaoui-mourad.workers.dev/'

function Projects({ projects, personalProjects }) {
  const { t } = useLanguage()

  return (
    <>
      <section id="personal" className="section">
        <div className="container">
          <Reveal>
            <SectionTitle eyebrow={t.personal.eyebrow} title={t.personal.title} />
          </Reveal>
          <div className="projects-grid">
            {personalProjects.map((project, index) => (
              <ProjectCard key={project.name} project={project} index={index} />
            ))}
          </div>
          <LiveDemo id="idevia-test" url={IDEVIA_URL} demo={t.personal.demo} />
        </div>
      </section>
      <section id="projects" className="section">
        <div className="container">
          <Reveal>
            <SectionTitle eyebrow={t.projects.eyebrow} title={t.projects.title} />
          </Reveal>
          <div className="projects-grid">
            {projects.map((project, index) => (
              <Fragment key={project.name}>
                <ProjectCard project={project} index={index} />
                {project.embed ? (
                  <LiveDemo
                    id={project.embed.id}
                    url={project.embed.url}
                    demo={project.embed}
                    tone="light"
                  />
                ) : null}
              </Fragment>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default Projects
