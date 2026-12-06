import { ArrowDown, ArrowDownRight } from 'lucide-react'
import teamPhoto from '../../assets/teams/team_photo.jpeg'
import { Robot } from '../components/HeroRobot'

export function HomeSection() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="eyebrow-mark" aria-hidden="true" />
            Natick High School · Robotics
          </p>
          <h1 id="hero-title" aria-label="Build what moves you.">
            Build what
            <br />
            <span>moves you.</span>
          </h1>
          <p className="hero-description">
            Three student teams. One shared pursuit. A community that turns curiosity into
            robots, confidence, and possibility.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#teams">
              Meet the teams <ArrowDownRight size={17} aria-hidden="true" />
            </a>
            <a className="text-link" href="#about">
              Get to know us <ArrowDown size={15} aria-hidden="true" />
            </a>
          </div>
          <div className="hero-mark">
            <span>FIRST</span>
            <span>TECH CHALLENGE</span>
            <span className="hero-mark-rule" />
            <span>STUDENT-LED. COMMUNITY-POWERED.</span>
          </div>
        </div>
        <figure className="hero-photo">
          <img
            src={teamPhoto}
            alt="RoboNatick students collaborate around a robot in their workshop"
            fetchPriority="high"
          />
          <figcaption>
            <span>Ideas take shape here.</span>
            <span>Natick, Massachusetts</span>
          </figcaption>
          <div className="photo-index" aria-hidden="true">
            RN
            <br />/ 01
          </div>
        </figure>
      </div>
      <Robot />
      <a className="scroll-cue" href="#about" aria-label="Scroll to About RoboNatick">
        <span>Scroll to explore</span>
        <ArrowDown size={16} aria-hidden="true" />
      </a>
    </section>
  )
}
