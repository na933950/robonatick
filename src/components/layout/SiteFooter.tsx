import { ArrowUpRight } from 'lucide-react'
import headerLogo from '../../../assets/teams/RoboNatick header.png'
import { navigation } from '../../app/navigation'

export function SiteFooter({ programEmail }: { programEmail: string }) {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <a className="footer-brand" href="#home" aria-label="RoboNatick, back to top">
          <img src={headerLogo} alt="" />
          <span>Natick High School · Natick, MA</span>
        </a>
        <nav aria-label="Footer navigation" className="footer-nav">
          {navigation.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <a className="footer-mail" href={`mailto:${programEmail}`}>
          Say hello <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </div>
      <div className="container footer-bottom">
        <span>RoboNatick · Student robotics at Natick High</span>
        <span>LEARN · BUILD · SHARE</span>
      </div>
    </footer>
  )
}
