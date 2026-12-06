type FeedNoticeProps = {
  loading: boolean
  warnings: string[]
}

export function FeedNotice({ loading, warnings }: FeedNoticeProps) {
  if (!loading && warnings.length === 0) return null

  return (
    <div
      className={`feed-notice${warnings.length > 0 ? ' feed-notice-warning' : ''}`}
      role="status"
    >
      {loading ? (
        <>
          <span className="loading-dot" aria-hidden="true" />
          Checking published program updates…
        </>
      ) : (
        <>
          <span aria-hidden="true">i</span>
          <div>
            {warnings.map((warning) => (
              <p key={warning}>{warning}</p>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
