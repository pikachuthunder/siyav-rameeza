import { useState, useEffect } from 'react'

const ADMIN_PASSWORD = 'siyavrameeza2026'

export default function AdminPage() {
  const [authed, setAuthed] = useState(false)
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [responses, setResponses] = useState([])
  const [duaCount, setDuaCount] = useState(0)
  const [loading, setLoading] = useState(false)
  const [filter, setFilter] = useState('All')

  const handleLogin = () => {
    if (password === ADMIN_PASSWORD) {
      setAuthed(true)
      loadData()
    } else {
      setError('Incorrect password')
    }
  }

  const loadData = async () => {
    setLoading(true)
    try {
      const rsvpData = await window.storage.get('rsvp-responses').catch(() => null)
      const data = rsvpData ? JSON.parse(rsvpData.value) : []
      setResponses(data)

      const duaData = await window.storage.get('dua-count').catch(() => null)
      setDuaCount(duaData ? parseInt(duaData.value) : 0)
    } catch (e) {
      setResponses([])
    }
    setLoading(false)
  }

  const filtered = filter === 'All' ? responses : responses.filter(r => r.event === filter || r.event === 'Both')

  const totalMembers = responses.reduce((s, r) => s + (r.familyCount || 0), 0)
  const mehndiTotal = responses
    .filter(r => r.event === 'Mehndi' || r.event === 'Both')
    .reduce((s, r) => s + (r.familyCount || 0), 0)
  const nikkahTotal = responses
    .filter(r => r.event === 'Nikkah' || r.event === 'Both')
    .reduce((s, r) => s + (r.familyCount || 0), 0)

  const labelStyle = {
    fontFamily: 'Lato, sans-serif',
    fontSize: '10px',
    letterSpacing: '0.18em',
    color: '#C9A84C',
    display: 'block',
    marginBottom: '0.4rem',
  }

  if (!authed) {
    return (
      <div className="page" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', padding: '2rem' }}>
        <div style={{ width: '100%', maxWidth: '360px', textAlign: 'center' }}>
          <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '13px', color: '#C9A84C', letterSpacing: '0.22em', marginBottom: '0.5rem' }}>
            ADMIN ACCESS
          </div>
          <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '28px', color: '#3D2B1F', fontStyle: 'italic', marginBottom: '2rem' }}>
            Siyav & Rameeza
          </div>
          <div style={{ background: '#FDFAF7', border: '1px solid #EDE4D8', padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <label style={labelStyle}>PASSWORD</label>
              <input
                type="password"
                value={password}
                onChange={e => { setPassword(e.target.value); setError('') }}
                onKeyDown={e => e.key === 'Enter' && handleLogin()}
                placeholder="Enter admin password"
                style={{
                  width: '100%',
                  padding: '0.75rem 1rem',
                  border: `1px solid ${error ? '#C97F92' : '#EDE4D8'}`,
                  borderRadius: '2px',
                  background: '#FDFAF7',
                  fontFamily: 'Cormorant Garamond, serif',
                  fontSize: '16px',
                  color: '#3D2B1F',
                  outline: 'none',
                }}
              />
              {error && <div style={{ fontFamily: 'Lato, sans-serif', fontSize: '11px', color: '#C97F92', marginTop: '0.3rem' }}>{error}</div>}
            </div>
            <button
              onClick={handleLogin}
              style={{
                background: '#3D2B1F',
                color: '#F5EFE6',
                border: 'none',
                padding: '0.9rem',
                fontFamily: 'Lato, sans-serif',
                fontSize: '11px',
                letterSpacing: '0.2em',
                cursor: 'pointer',
                borderRadius: '2px',
              }}
            >
              ENTER
            </button>
          </div>
          <div style={{ fontFamily: 'Lato, sans-serif', fontSize: '10px', color: '#6B4C3B', marginTop: '1rem', opacity: 0.6 }}>
            Admin password: siyavrameeza2026
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="page" style={{ padding: '2rem 1.5rem', maxWidth: '800px', margin: '0 auto' }}>
      <style>{`
        @keyframes fadeUp { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
        .fade { animation: fadeUp 0.5s ease both; }
        table { border-collapse: collapse; width: 100%; }
        td, th { padding: 0.65rem 0.75rem; border-bottom: 1px solid #EDE4D8; text-align: left; }
      `}</style>

      <div className="fade" style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '13px', color: '#C9A84C', letterSpacing: '0.22em' }}>GUEST LIST</div>
        <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '32px', color: '#3D2B1F', fontStyle: 'italic' }}>Siyav & Rameeza</div>
        <div style={{ width: '50px', height: '1px', background: '#C9A84C', margin: '0.6rem auto' }} />
      </div>

      <div className="fade" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
        {[
          { label: 'TOTAL GUESTS', value: responses.length },
          { label: 'TOTAL FAMILY MEMBERS', value: totalMembers },
          { label: 'MEHNDI ATTENDEES', value: mehndiTotal },
          { label: 'NIKKAH ATTENDEES', value: nikkahTotal },
          { label: 'DUAS MADE', value: duaCount },
        ].map(({ label, value }) => (
          <div key={label} style={{
            background: '#FDFAF7',
            border: '1px solid #EDE4D8',
            padding: '1.2rem',
            textAlign: 'center',
            borderRadius: '2px',
          }}>
            <div style={{ fontFamily: 'Lato, sans-serif', fontSize: '9px', letterSpacing: '0.18em', color: '#C9A84C', marginBottom: '0.4rem' }}>{label}</div>
            <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '32px', color: '#3D2B1F' }}>{value}</div>
          </div>
        ))}
      </div>

      <div className="fade" style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
        {['All', 'Mehndi', 'Nikkah'].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            style={{
              padding: '0.5rem 1.2rem',
              border: `1px solid ${filter === f ? '#C9A84C' : '#EDE4D8'}`,
              background: filter === f ? '#3D2B1F' : '#FDFAF7',
              color: filter === f ? '#F5EFE6' : '#6B4C3B',
              fontFamily: 'Lato, sans-serif',
              fontSize: '10px',
              letterSpacing: '0.12em',
              cursor: 'pointer',
              borderRadius: '2px',
              transition: 'all 0.2s',
            }}
          >
            {f.toUpperCase()}
          </button>
        ))}
        <button
          onClick={loadData}
          style={{
            marginLeft: 'auto',
            padding: '0.5rem 1.2rem',
            border: '1px solid #EDE4D8',
            background: '#FDFAF7',
            color: '#6B4C3B',
            fontFamily: 'Lato, sans-serif',
            fontSize: '10px',
            letterSpacing: '0.12em',
            cursor: 'pointer',
            borderRadius: '2px',
          }}
        >
          REFRESH
        </button>
      </div>

      <div className="fade" style={{ background: '#FDFAF7', border: '1px solid #EDE4D8', borderRadius: '2px', overflow: 'hidden' }}>
        {loading ? (
          <div style={{ padding: '3rem', textAlign: 'center', fontFamily: 'Cormorant Garamond, serif', fontSize: '18px', color: '#6B4C3B', fontStyle: 'italic' }}>
            Loading responses...
          </div>
        ) : filtered.length === 0 ? (
          <div style={{ padding: '3rem', textAlign: 'center', fontFamily: 'Cormorant Garamond, serif', fontSize: '18px', color: '#6B4C3B', fontStyle: 'italic' }}>
            No RSVPs yet
          </div>
        ) : (
          <table>
            <thead>
              <tr style={{ background: '#F5EFE6' }}>
                {['Name', 'Relation', 'Attending', 'Family Members', 'Submitted'].map(h => (
                  <th key={h} style={{ fontFamily: 'Lato, sans-serif', fontSize: '9px', letterSpacing: '0.15em', color: '#C9A84C', fontWeight: 400 }}>
                    {h.toUpperCase()}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((r, i) => (
                <tr key={r.id} style={{ background: i % 2 === 0 ? '#FDFAF7' : '#FAF6F2' }}>
                  <td style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '16px', color: '#3D2B1F' }}>{r.name}</td>
                  <td style={{ fontFamily: 'Lato, sans-serif', fontSize: '11px', color: '#6B4C3B' }}>{r.relation}</td>
                  <td>
                    <span style={{
                      background: r.event === 'Both' ? '#3D2B1F' : r.event === 'Mehndi' ? '#F2C4CE' : '#EDE4D8',
                      color: r.event === 'Both' ? '#F5EFE6' : '#3D2B1F',
                      padding: '2px 8px',
                      borderRadius: '2px',
                      fontFamily: 'Lato, sans-serif',
                      fontSize: '9px',
                      letterSpacing: '0.1em',
                    }}>
                      {r.event?.toUpperCase()}
                    </span>
                  </td>
                  <td style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '20px', color: '#3D2B1F', textAlign: 'center' }}>{r.familyCount}</td>
                  <td style={{ fontFamily: 'Lato, sans-serif', fontSize: '10px', color: '#6B4C3B' }}>
                    {r.submittedAt ? new Date(r.submittedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <div style={{ textAlign: 'center', marginTop: '2rem', fontFamily: 'Cormorant Garamond, serif', fontSize: '13px', color: '#6B4C3B', fontStyle: 'italic' }}>
        Naif Grand Venue · 4 Sept Mehndi · 6 Sept Nikkah 2026
      </div>
    </div>
  )
}
