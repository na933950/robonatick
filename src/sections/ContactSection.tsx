import { ArrowUpRight, Mail } from 'lucide-react'
import newsletterQr from '../../assets/newsletter/RoboNatick Newsletter QR Code.png'
import newsletterFlyer from '../../assets/newsletter/Robotics Mailing List Sign Up Updated.pdf'
import { SectionLabel } from '../components/SectionLabel'
import type { SiteContent } from '../data/types'

export function ContactSection({ content }: { content: SiteContent }) {
  return (
    <section className="section contact-section" id="contact" aria-labelledby="contact-title">
      <div className="container contact-grid">
        <div className="contact-copy">
          <SectionLabel>Let’s make something matter</SectionLabel>
          <h2 id="contact-title">There’s a place for you here.</h2>
          <p>
            Curious about the program, interested in mentoring, or looking for ways to support
            student robotics? We’d love to hear from you.
          </p>
          <a className="contact-email" href={`mailto:${content.site.programEmail}`}>
            <Mail size={19} aria-hidden="true" />
            {content.site.programEmail}
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
        <aside className="newsletter-card" aria-labelledby="newsletter-title">
          <div className="newsletter-copy">
            <SectionLabel>Stay in the loop</SectionLabel>
            <h3 id="newsletter-title">A little robotics in your inbox.</h3>
            <p>Get occasional updates on how our teams are doing throughout the season.</p>
            <a
              className="text-link"
              href={content.site.newsletterSignupUrl}
              target="_blank"
              rel="noreferrer"
            >
              Sign up for the newsletter <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <a className="flyer-link" href={newsletterFlyer} target="_blank" rel="noreferrer">
              View the original signup flyer
            </a>
          </div>
          <a
            className="qr-link"
            href={content.site.newsletterSignupUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Open the RoboNatick newsletter signup form"
          >
            <img src={newsletterQr} alt="QR code for the RoboNatick newsletter signup form" />
          </a>
        </aside>
      </div>
    </section>
  )
}
