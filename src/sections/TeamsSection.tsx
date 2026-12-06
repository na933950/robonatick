import { ArrowUpRight } from 'lucide-react'
import { SectionLabel } from '../components/SectionLabel'
import type { SiteContent, Team } from '../data/types'

const teamLevelOrder: Record<string, number> = {
  freshman: 0,
  freshmen: 0,
  jv: 1,
  'junior varsity': 1,
  varsity: 2,
}

function getTeamOrder(team: Team): number {
  return teamLevelOrder[team.level.toLowerCase()] ?? 3
}

export function TeamsSection({ content }: { content: SiteContent }) {
  const teams = [...content.teams].sort(
    (first, second) => getTeamOrder(first) - getTeamOrder(second),
  )

  return (
    <section className="section teams-section" id="teams" aria-labelledby="teams-title">
      <div className="container">
        <div className="section-heading-row">
          <div>
            <SectionLabel>One program, three paths</SectionLabel>
            <h2 id="teams-title">Find your team.</h2>
          </div>
          <p className="section-intro">
            From first-year builders to seasoned competitors, students grow their skills and
            make something real together.
          </p>
        </div>
        <div className="team-list">
          {teams.map((team, index) => (
            <article className="team-row" key={team.number}>
              <div className="team-number">
                <span>{String(index + 1).padStart(2, '0')}</span>
                <strong>{team.number}</strong>
              </div>
              <div className="team-detail">
                <p className="team-level">{team.level} · FIRST Tech Challenge</p>
                <h3>{team.name}</h3>
                <p>
                  {team.description ||
                    'A Natick High robotics team building skills through design, engineering, and competition.'}
                </p>
              </div>
              <div className="team-action">
                {team.logoUrl && <img className="team-logo" src={team.logoUrl} alt="" />}
                <a
                  className="round-link"
                  href={
                    team.teamUrl ||
                    `mailto:${team.contactEmail || content.site.programEmail}?subject=${encodeURIComponent(`Team ${team.number} inquiry`)}`
                  }
                  target={team.teamUrl ? '_blank' : undefined}
                  rel={team.teamUrl ? 'noreferrer' : undefined}
                  aria-label={
                    team.teamUrl ? `Visit ${team.name} team link` : `Ask about ${team.name}`
                  }
                >
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
        {content.teams.length === 0 && (
          <p className="empty-note">Team profiles have not been published yet.</p>
        )}
      </div>
    </section>
  )
}
