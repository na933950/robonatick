import { ArrowRight, Check } from 'lucide-react'
import { SectionLabel } from '../components/SectionLabel'
import type { SiteContent } from '../data/types'

const communityImages = [
  {
    src: 'natick-days-community-booth.jpg',
    alt: 'RoboNatick students welcome visitors to their Natick Days booth',
  },
  {
    src: 'natick-days-robot-demonstration.jpg',
    alt: 'A RoboNatick robot demonstration at Natick Days',
  },
  {
    src: 'robot-demonstration-community-visitors.jpg',
    alt: 'Students introduce a robot to a young community visitor',
  },
  {
    src: 'robot-demonstration-students.jpg',
    alt: 'Students gather around a RoboNatick robot',
  },
]

export function CommunitySection({ content }: { content: SiteContent }) {
  const currentOutreach = content.outreach.filter((activity) => activity.status === 'reported')
  const pastOutreach = content.outreach.filter((activity) => activity.status === 'past')
  const plannedOutreach = content.outreach.filter((activity) => activity.status === 'planned')

  return (
    <section className="community-section" aria-labelledby="community-title">
      <div className="container community-grid">
        <div className="community-heading">
          <SectionLabel>Learning goes both ways</SectionLabel>
          <h2 id="community-title">
            Better builders
            <br />
            <span>build community.</span>
          </h2>
          <p>
            Sharing what we learn is part of the work. RoboNatick students bring STEM into the
            wider Natick community—and bring new ideas back to the workshop.
          </p>
          <a className="community-link" href="#involved">
            Find a way to pitch in <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>
        <div className="community-story">
          <div className="community-gallery">
            {communityImages.map((image) => (
              <img
                key={image.src}
                src={`${import.meta.env.BASE_URL}images/${image.src}`}
                alt={image.alt}
                loading="lazy"
              />
            ))}
          </div>
          <div className="story-caption">
            <span>RoboNatick brings robotics into the Natick community.</span>
            <span>OUT IN THE COMMUNITY</span>
          </div>
        </div>
        <div className="outreach-column">
          <div className="activity-list">
            <h3 className="activity-list-heading">Around Natick today</h3>
            {currentOutreach.map((activity, index) => (
              <article className="activity-item" key={activity.name}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{activity.name}</h3>
                  <p>{activity.description}</p>
                </div>
                <Check size={16} aria-hidden="true" />
              </article>
            ))}
            {plannedOutreach.map((activity, index) => (
              <article className="activity-item activity-planned" key={activity.name}>
                <span>{String(currentOutreach.length + index + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{activity.name}</h3>
                  <p>{activity.description}</p>
                </div>
                <span className="planned-tag">Planned</span>
              </article>
            ))}
            {currentOutreach.length === 0 && plannedOutreach.length === 0 && (
              <p className="activity-empty">
                Outreach updates will appear here when they are ready to share.
              </p>
            )}
          </div>
          {pastOutreach.length > 0 && (
            <div className="activity-history">
              <h3 className="activity-list-heading">From past seasons</h3>
              {pastOutreach.map((activity, index) => (
                <article className="activity-item activity-item-past" key={activity.name}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <div>
                    <h3>{activity.name}</h3>
                    <p>{activity.description}</p>
                  </div>
                  <span className="planned-tag">Past</span>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
