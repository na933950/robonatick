import { useEffect, useState } from 'react'
import { feedUrls, loadSiteContent } from './content'
import { seedContent } from './seed'

const hasConfiguredFeeds = Object.values(feedUrls).some(Boolean)

export function useSiteContent() {
  const [content, setContent] = useState(seedContent)
  const [warnings, setWarnings] = useState<string[]>([])
  const [loading, setLoading] = useState(hasConfiguredFeeds)

  useEffect(() => {
    if (!hasConfiguredFeeds) return
    let active = true

    loadSiteContent()
      .then((result) => {
        if (!active) return
        setContent(result.content)
        setWarnings(result.warnings)
        setLoading(false)
      })
      .catch((error: unknown) => {
        if (!active) return
        const detail = error instanceof Error ? error.message : 'Unknown data error.'
        setWarnings([
          `Published content could not be updated (${detail}); local content is shown.`,
        ])
        setLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  return { content, warnings, loading }
}
