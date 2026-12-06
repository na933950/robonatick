import { ArrowUpRight, ExternalLink } from 'lucide-react'
import { SectionLabel } from '../components/SectionLabel'
import type { SiteContent } from '../data/types'

export function AboutSection({ content }: { content: SiteContent }) {
  return (
    <section className="intro-section" id="about" aria-labelledby="about-title">
      <div className="container intro-grid">
        <div className="intro-heading">
          <SectionLabel>Curiosity, with a toolkit</SectionLabel>
          <h2 id="about-title">
            More than robots.
            <br />
            <span>A way to learn.</span>
          </h2>
        </div>
        <div className="intro-copy">
          <p>
            RoboNatick is the home of competitive robotics at Natick High School. Students
            imagine, design, build, and program robots for the{' '}
            <a href={content.site.ftcUrl} target="_blank" rel="noreferrer">
              FIRST Tech Challenge <ExternalLink size={14} aria-hidden="true" />
            </a>
            —and learn to solve hard problems as a team along the way.
          </p>
          <p>
            Three teams share tools, know-how, and a passion for engineering. Each season brings
            a new challenge and another chance to make something together.
          </p>
          <a className="text-link" href={content.site.ftcUrl} target="_blank" rel="noreferrer">
            Explore FIRST Tech Challenge <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
        <div className="intro-foot">
          <span>MADE IN NATICK</span>
          <span>LEARN TOGETHER · BUILD WHAT’S NEXT</span>
        </div>
      </div>
    </section>
  )
}
