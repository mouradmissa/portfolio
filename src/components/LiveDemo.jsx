import { useState } from 'react'

function LiveDemo({ id, url, demo, tone = 'dark' }) {
  const [loaded, setLoaded] = useState(false)

  return (
    <div className={`live-demo live-demo-${tone}`} id={id}>
      <div className="live-demo-head">
        <div>
          <h3>{demo.title}</h3>
          <p>{demo.text}</p>
        </div>
        <a className="btn-primary" href={url} target="_blank" rel="noreferrer">
          {demo.open}
        </a>
      </div>
      <div className="live-frame">
        {loaded ? null : <p className="live-loading">{demo.loading}</p>}
        <iframe
          title={demo.frameTitle}
          src={url}
          onLoad={() => setLoaded(true)}
          allow="clipboard-write; fullscreen; popups"
        />
      </div>
    </div>
  )
}

export default LiveDemo
