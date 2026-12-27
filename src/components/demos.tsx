/** Browser versions of what four of the npm packages do on a phone. */
import {useEffect, useRef, useState} from 'react'

import apps from '../data/apps'

/* ---------- image colours ---------- */

const hex = (rgb: number[]) => `#${rgb.map((v) => v.toString(16).padStart(2, '0')).join('')}`

const prominentColors = async (src: string) => {
  const img = new Image()
  img.src = src
  await img.decode()
  const size = 72
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const ctx = canvas.getContext('2d', {willReadFrequently: true})
  if (!ctx) {
    return []
  }
  ctx.drawImage(img, 0, 0, size, size)
  const {data} = ctx.getImageData(0, 0, size, size)
  const buckets = new Map<number, number[]>()
  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] < 200) {
      continue
    }
    const key = ((data[i] >> 4) << 8) | ((data[i + 1] >> 4) << 4) | (data[i + 2] >> 4)
    const b = buckets.get(key) ?? [0, 0, 0, 0]
    b[0] += data[i]
    b[1] += data[i + 1]
    b[2] += data[i + 2]
    b[3]++
    buckets.set(key, b)
  }
  const ranked = [...buckets.values()]
    .map(([r, g, b, n]) => {
      const rgb = [r / n, g / n, b / n].map(Math.round)
      const vivid = Math.max(...rgb) - Math.min(...rgb)
      return {rgb, weight: n * (1 + vivid / 40)}
    })
    .sort((a, b) => b.weight - a.weight)
  const picked: number[][] = []
  for (const {rgb} of ranked) {
    if (picked.every((p) => Math.hypot(...p.map((v, i) => v - rgb[i])) > 58)) {
      picked.push(rgb)
    }
    if (picked.length === 5) {
      break
    }
  }
  return picked.map(hex)
}

const SOURCES = apps.filter((a) => a.shots.length)

const Colors = () => {
  const [app, setApp] = useState(SOURCES.find((a) => a.id === 'kbc') ?? SOURCES[0])
  const [colors, setColors] = useState<string[]>([])

  useEffect(() => {
    let live = true
    prominentColors(app.shots[0].src).then((c) => live && setColors(c))
    return () => {
      live = false
    }
  }, [app])

  return (
    <div className="demo-colors">
      <div className="swatches" role="img" aria-label={`Colours found: ${colors.join(', ')}`}>
        {[0, 1, 2, 3, 4].map((i) => (
          <span key={i} style={{background: colors[i] ?? colors[0]}} />
        ))}
      </div>
      <div className="demo-bar">
        <p>Pick a screen to read its colours</p>
        <div className="pick">
          {SOURCES.map((a) => (
            <button
              key={a.id}
              type="button"
              aria-label={a.name}
              aria-pressed={a === app}
              onClick={() => setApp(a)}
            >
              <img src={a.icon} alt="" width={192} height={192} loading="lazy" />
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ---------- ripple ---------- */

const Ripple = () => {
  const [waves, setWaves] = useState<Array<{id: number; x: number; y: number}>>([])
  const nextId = useRef(0)

  const press = (e: React.MouseEvent<HTMLButtonElement>) => {
    const box = e.currentTarget.getBoundingClientRect()
    const byKeyboard = e.detail === 0
    const x = byKeyboard ? box.width / 2 : e.clientX - box.left
    const y = byKeyboard ? box.height / 2 : e.clientY - box.top
    setWaves((w) => [...w.slice(-5), {id: nextId.current++, x, y}])
  }

  return (
    <button type="button" className="demo-ripple" onClick={press}>
      {waves.map((w) => (
        <span
          key={w.id}
          className="wave"
          style={{translate: `${w.x}px ${w.y}px`}}
          onAnimationEnd={() => setWaves((all) => all.filter((o) => o.id !== w.id))}
        />
      ))}
      <span className="demo-ripple-label">Press anywhere</span>
    </button>
  )
}

/* ---------- device time format ---------- */

const Time = () => {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(t)
  }, [])
  const twelve = new Intl.DateTimeFormat(undefined, {hour: 'numeric'}).resolvedOptions().hour12

  return (
    <div className="demo-time">
      <time dateTime={now.toISOString()}>
        {now.toLocaleTimeString(undefined, {hour: 'numeric', minute: '2-digit'})}
      </time>
      <p>Your device uses {twelve ? '12-hour' : '24-hour'} time.</p>
    </div>
  )
}

/* ---------- media metadata ---------- */

const bytes = (n: number) =>
  n > 1e6 ? `${(n / 1e6).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1e3))} KB`

const readMedia = (file: File) =>
  new Promise<Array<[string, string]>>((resolve, reject) => {
    const rows: Array<[string, string]> = [
      ['Name', file.name],
      ['Type', file.type],
      ['Size', bytes(file.size)]
    ]
    const url = URL.createObjectURL(file)
    const finish = (extra: Array<[string, string]>) => {
      URL.revokeObjectURL(url)
      resolve([...rows, ...extra])
    }
    const fail = () => {
      URL.revokeObjectURL(url)
      reject(new Error('unreadable'))
    }
    if (file.type.startsWith('image/')) {
      const img = new Image()
      img.onload = () => finish([['Dimensions', `${img.naturalWidth} × ${img.naturalHeight}`]])
      img.onerror = fail
      img.src = url
    } else if (/^(video|audio)\//.test(file.type)) {
      const isVideo = file.type.startsWith('video/')
      const media = document.createElement(isVideo ? 'video' : 'audio')
      media.preload = 'metadata'
      media.onloadedmetadata = () => {
        const extra: Array<[string, string]> = [['Duration', `${media.duration.toFixed(1)} s`]]
        if (media instanceof HTMLVideoElement) {
          extra.unshift(['Dimensions', `${media.videoWidth} × ${media.videoHeight}`])
        }
        finish(extra)
      }
      media.onerror = fail
      media.src = url
    } else {
      fail()
    }
  })

const Metadata = () => {
  const [rows, setRows] = useState<Array<[string, string]>>([])
  const [error, setError] = useState('')
  const [over, setOver] = useState(false)

  const read = async (file?: File) => {
    setOver(false)
    if (!file) {
      return
    }
    try {
      setRows(await readMedia(file))
      setError('')
    } catch {
      setRows([])
      setError('This browser can’t read that file. Try a JPG, PNG, MP4 or MP3.')
    }
  }

  return (
    <label
      className="demo-meta"
      data-over={over || undefined}
      onDragOver={(e) => {
        e.preventDefault()
        setOver(true)
      }}
      onDragLeave={() => setOver(false)}
      onDrop={(e) => {
        e.preventDefault()
        read(e.dataTransfer.files[0])
      }}
    >
      <input
        type="file"
        className="sr-only"
        accept="image/*,video/*,audio/*"
        onChange={(e) => read(e.target.files?.[0])}
      />
      <strong>
        {rows.length ? 'Choose another file' : 'Choose or drop a photo, video or song'}
      </strong>
      <span aria-live="polite">{error || 'It is read here and never leaves your browser.'}</span>
      {rows.length > 0 && (
        <dl>
          {rows.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      )}
    </label>
  )
}

export default {colors: Colors, ripple: Ripple, time: Time, metadata: Metadata}
