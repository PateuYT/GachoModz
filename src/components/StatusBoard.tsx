import { useEffect, useRef } from 'react'
import { RefreshCw, AlertTriangle, CheckCircle } from 'lucide-react'

const statuses = [
  { game: 'FiveM: Gacho',      status: 'Undetected', since: '5 days ago',  note: 'Fully operational' },
  { game: 'Fortnite: Gacho',   status: 'Undetected', since: '1 day ago',   note: 'Latest update applied' },
  { game: 'CS2: Gacho',        status: 'Undetected', since: '2 days ago',  note: 'Stable — competitive safe' },
  { game: 'Warzone: Gacho',    status: 'Undetected', since: '3 days ago',  note: 'Fully operational' },
  { game: 'Apex: Gacho',       status: 'Undetected', since: '4 days ago',  note: 'Fully operational' },
  { game: 'Valorant: Gacho',   status: 'Updating',   since: '6 hours ago', note: 'Vanguard patch — temporarily paused' },
  { game: 'Rust: Gacho',       status: 'Undetected', since: '8 days ago',  note: 'Fully operational' },
  { game: 'DayZ: Gacho',       status: 'Undetected', since: '10 days ago', note: 'Fully operational' },
]

type Status = 'Undetected' | 'Updating' | 'Testing' | 'Detected'
const sc: Record<Status, { text: string; bg: string }> = {
  Undetected: { text: '#22C55E', bg: 'rgba(34,197,94,0.08)' },
  Updating:   { text: '#F59E0B', bg: 'rgba(245,158,11,0.08)' },
  Testing:    { text: '#A1A1AA', bg: 'rgba(161,161,170,0.08)' },
  Detected:   { text: '#EF4444', bg: 'rgba(239,68,68,0.08)' },
}

export default function StatusBoard() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const obs = new IntersectionObserver(
      es => es.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.05 }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  const undetected = statuses.filter(s => s.status === 'Undetected').length
  const updating   = statuses.filter(s => s.status === 'Updating').length

  return (
    <section id="status" style={{ padding: '0 24px 100px' }}>
      <div className="section-wrap">
        <div ref={ref} className="reveal">
          {/* Header */}
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 24, flexWrap: 'wrap', gap: 16 }}>
            <div>
              <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--red)', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 5 }}>Live Status</div>
              <h2 style={{ fontSize: 26, fontWeight: 800, letterSpacing: '-0.02em' }}>Product Status Board</h2>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--muted)' }}>
              <RefreshCw size={12} />
              Auto-updated · Last checked just now
            </div>
          </div>

          {/* Summary row */}
          <div style={{ display: 'flex', gap: 10, marginBottom: 16, flexWrap: 'wrap' }}>
            <div style={{
              display: 'flex', alignItems: 'center', gap: 8,
              padding: '10px 18px',
              background: 'rgba(34,197,94,0.07)',
              border: '1px solid rgba(34,197,94,0.2)',
              borderRadius: 9,
            }}>
              <CheckCircle size={15} color="#22C55E" />
              <span style={{ fontSize: 13, fontWeight: 600, color: '#22C55E' }}>{undetected} Undetected</span>
            </div>
            {updating > 0 && (
              <div style={{
                display: 'flex', alignItems: 'center', gap: 8,
                padding: '10px 18px',
                background: 'rgba(245,158,11,0.07)',
                border: '1px solid rgba(245,158,11,0.2)',
                borderRadius: 9,
              }}>
                <AlertTriangle size={15} color="#F59E0B" />
                <span style={{ fontSize: 13, fontWeight: 600, color: '#F59E0B' }}>{updating} Updating — sales paused</span>
              </div>
            )}
          </div>

          {/* Status list */}
          <div style={{ border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden' }}>
            <div style={{
              display: 'grid', gridTemplateColumns: '1fr 130px 130px 1fr',
              padding: '10px 20px',
              background: 'var(--bg2)',
              borderBottom: '1px solid var(--border)',
            }}>
              {['Product', 'Status', 'Since', 'Note'].map(h => (
                <div key={h} style={{ fontSize: 11, fontWeight: 600, color: 'var(--muted)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>{h}</div>
              ))}
            </div>
            {statuses.map((s, i) => {
              const c = sc[s.status as Status]
              return (
                <div key={s.game} style={{
                  display: 'grid', gridTemplateColumns: '1fr 130px 130px 1fr',
                  padding: '14px 20px',
                  borderBottom: i < statuses.length - 1 ? '1px solid var(--border)' : 'none',
                  background: 'var(--surface)',
                  transition: 'background .1s',
                }}
                onMouseEnter={e => (e.currentTarget.style.background = 'var(--surface2)')}
                onMouseLeave={e => (e.currentTarget.style.background = 'var(--surface)')}
                >
                  <div style={{ fontSize: 14, fontWeight: 600 }}>{s.game}</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span style={{ width: 7, height: 7, borderRadius: '50%', background: c.text, display: 'inline-block' }} />
                    <span style={{
                      fontSize: 12, fontWeight: 700, color: c.text,
                      padding: '2px 8px', borderRadius: 4, background: c.bg,
                    }}>{s.status}</span>
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--muted)', display: 'flex', alignItems: 'center' }}>{s.since}</div>
                  <div style={{ fontSize: 12, color: 'var(--text2)', display: 'flex', alignItems: 'center' }}>{s.note}</div>
                </div>
              )
            })}
          </div>

          <p style={{ fontSize: 12, color: 'var(--muted)', marginTop: 12 }}>
            Sales automatically pause when a product is Updating or Detected. Check status before every session.
          </p>
        </div>
      </div>
    </section>
  )
}
