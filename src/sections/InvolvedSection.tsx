import { ArrowUpRight, CalendarDays, HeartHandshake } from 'lucide-react'
import { SectionLabel } from '../components/SectionLabel'
import type { ProgramEvent, SiteContent, SupportEntry } from '../data/types'

function formatEventDate(date: string): string {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${date}T00:00:00Z`))
}

function EventList({ events }: { events: ProgramEvent[] }) {
  if (events.length === 0) {
    return (
      <p className="empty-note">
        <CalendarDays size={18} aria-hidden="true" />
        No upcoming events have been published yet.
      </p>
    )
  }

  return (
    <ul className="event-list">
      {events.map((event) => (
        <li key={`${event.title}-${event.date}`}>
          <div className="event-date">{formatEventDate(event.date)}</div>
          <div className="event-copy">
            <h3>{event.title}</h3>
            {event.description && <p>{event.description}</p>}
            {event.location && <span>{event.location}</span>}
          </div>
          {event.url && (
            <a
              className="text-link"
              href={event.url}
              target="_blank"
              rel="noreferrer"
              aria-label={`More about ${event.title}`}
            >
              Details <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          )}
        </li>
      ))}
    </ul>
  )
}

function SupportItem({ entry }: { entry: SupportEntry }) {
  const details = (
    <>
      <span className="support-card-name">{entry.name}</span>
      {entry.description && (
        <span className="support-card-description">{entry.description}</span>
      )}
    </>
  )

  return (
    <li>
      {entry.url ? (
        <a className="support-card" href={entry.url} target="_blank" rel="noopener noreferrer">
          {details}
        </a>
      ) : (
        <div className="support-card support-card-static">{details}</div>
      )}
    </li>
  )
}

function SupportList({ entries }: { entries: SupportEntry[] }) {
  const current = entries.filter((entry) => entry.status === 'current')
  const past = entries.filter((entry) => entry.status === 'past')

  return (
    <div className="support-content">
      {current.length > 0 && (
        <div className="support-group">
          <h3>Current supporters</h3>
          <ul className="support-list">
            {current.map((entry) => (
              <SupportItem key={`${entry.name}-${entry.kind}`} entry={entry} />
            ))}
          </ul>
        </div>
      )}
      {past.length > 0 && (
        <div className="support-group">
          <h3>Past grant and community support</h3>
          <ul className="support-list">
            {past.map((entry) => (
              <SupportItem key={`${entry.name}-${entry.kind}`} entry={entry} />
            ))}
          </ul>
          <p className="support-caveat">
            Thank you to the organizations that have supported RoboNatick. Past support is not a
            statement of current sponsorship.
          </p>
        </div>
      )}
      {past.length === 0 && current.length === 0 && (
        <p className="empty-note">Supporter information has not been published yet.</p>
      )}
    </div>
  )
}

export function InvolvedSection({ content }: { content: SiteContent }) {
  return (
    <section
      className="section involved-section"
      id="involved"
      aria-labelledby="involved-title"
    >
      <div className="container">
        <div className="section-heading-row involved-heading">
          <div>
            <SectionLabel>Many ways to move forward</SectionLabel>
            <h2 id="involved-title">Help make it happen.</h2>
          </div>
          <p className="section-intro">
            Time, expertise, and support help students take an idea from the workbench to the
            competition floor.
          </p>
        </div>
        <div className="involved-grid">
          <div className="involved-panel sponsor-panel">
            <div className="panel-topline">
              <HeartHandshake size={21} aria-hidden="true" />
              <span>Good work is a team effort</span>
            </div>
            <h3>Support the next idea.</h3>
            <p>
              Every robot is a team effort. We’re grateful to the organizations that help Natick
              students learn, build, and compete.
            </p>
            <SupportList entries={content.support} />
            <a className="panel-link" href={`mailto:${content.site.programEmail}`}>
              Become a supporter <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
          <div className="involved-panel events-panel">
            <div className="panel-topline">
              <CalendarDays size={20} aria-hidden="true" />
              <span>On the calendar</span>
            </div>
            <h3>Meet us along the way.</h3>
            <p>Only confirmed, published future dates appear here.</p>
            <EventList events={content.events} />
            <figure className="event-photo">
              <img
                src={`${import.meta.env.BASE_URL}images/natick-days-robot-demonstration.jpg`}
                alt="A RoboNatick robot demonstration at Natick Days"
                loading="lazy"
              />
              <figcaption>Robotics up close at Natick Days.</figcaption>
            </figure>
          </div>
          {content.mentors.length > 0 && (
            <section className="involved-panel mentors-panel" aria-labelledby="mentors-title">
              <div className="panel-topline">
                <HeartHandshake size={21} aria-hidden="true" />
                <span>The people behind the program</span>
              </div>
              <h3 id="mentors-title">Coaches &amp; mentors.</h3>
              <p>
                A generous team of educators and experienced engineers helps students turn
                questions into know-how.
              </p>
              <div className="mentor-list">
                {content.mentors.map((mentor) => (
                  <article key={`${mentor.name}-${mentor.role}`}>
                    <strong>{mentor.name}</strong>
                    <span>{mentor.role}</span>
                    {mentor.team && <span className="mentor-team">{mentor.team}</span>}
                    {mentor.bio && <p>{mentor.bio}</p>}
                    {mentor.email && <a href={`mailto:${mentor.email}`}>{mentor.email}</a>}
                  </article>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </section>
  )
}
