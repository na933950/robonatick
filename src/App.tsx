import { AboutSection } from './sections/AboutSection'
import { CommunitySection } from './sections/CommunitySection'
import { ContactSection } from './sections/ContactSection'
import { HomeSection } from './sections/HomeSection'
import { InvolvedSection } from './sections/InvolvedSection'
import { TeamsSection } from './sections/TeamsSection'
import { FeedNotice } from './components/FeedNotice'
import { SiteFooter } from './components/layout/SiteFooter'
import { SiteHeader } from './components/layout/SiteHeader'
import { useSiteContent } from './data/useSiteContent'

function App() {
  const { content, warnings, loading } = useSiteContent()

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main-content">
        <FeedNotice loading={loading} warnings={warnings} />
        <HomeSection />
        <AboutSection content={content} />
        <TeamsSection content={content} />
        <CommunitySection content={content} />
        <InvolvedSection content={content} />
        <ContactSection content={content} />
      </main>
      <SiteFooter programEmail={content.site.programEmail} />
    </>
  )
}

export default App
