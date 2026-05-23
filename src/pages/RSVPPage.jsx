import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const RELATIONS = [
  'Sister', 'Brother', 'Mother', 'Father',
  'Cousin', 'Aunt', 'Uncle', 'Grandmother', 'Grandfather',
  'Close Friend', 'Colleague', 'Other'
]

export default function RSVPPage() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    name: '',
    relation: '',
    side: "Rameeza's family",
    event: 'Both',
    familyCount: 1,
  })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Please enter your name'
    if (!form.relation) e.relation = 'Please select your relation'
    if (!form.event) e.event = 'Please select which event(s) you will attend'
    if (!form.familyCount || form.familyCount < 1) e.familyCount = 'Please enter at least 1'
    return e
  }

  const handleSubmit = async () => {
    const e = validate()
    if (Object.keys(e).length > 0) { setErrors(e); return }
    setSubmitting(true)

    try {
      const existing = await window.storage.get('rsvp-responses').catch(() => null)
      const responses = existing ? JSON.parse(existing.value) : []
      const newEntry = {
        ...form,
        id: Date.now(),
        submittedAt: new Date().toISOString(),
      }
      responses.push(newEntry)
      await window.storage.set('rsvp-responses', JSON.stringify(responses))
      navigate('/thankyou')
    } catch (err) {
      console.error(err)
      navigate('/thankyou')
    }
  }

  const set = (key, val) => {
    setForm(f => ({ ...f, [key]: val }))
    setErrors(e => ({ ...e, [key]: undefined }))
  }

  const inputStyle = (err) => ({
    width: '100%',
    padding: '0.75rem 1rem',
    border: `1px solid ${err ? '#C97F92' : '#EDE4D8'}`,
    borderRadius: '2px',
    background: '#FDFAF7',
    fontFamily: 'Cormorant Garamond, serif',
    fontSize: '16px',
    color: '#3D2B1F',
    outline: 'none',
    transition: 'border-color 0.2s',
  })

  const labelStyle = {
    fontFamily: 'Lato, sans-serif',
    fontSize: '10px',
    letterSpacing: '0.18em',
    color: '#C9A84C',
    display: 'block',
    marginBottom: '0.4rem',
  }

  const errStyle = {
    fontFamily: 'Lato, sans-serif',
    fontSize: '11px',
    color: '#C97F92',
    marginTop: '0.3rem',
  }

  return (
    <div className="page" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '3rem 1.5rem' }}>
      <style>{`
        @keyframes fadeUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        .rsvp-card { animation: fadeUp 0.8s ease forwards; }
        select option { color: #3D2B1F; background: #FDFAF7; }
      `}</style>

      <div className="rsvp-card" style={{ width: '100%', maxWidth: '480px' }}>

        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <div style={{
            fontFamily: "'Noto Nastaliq Urdu', serif",
            fontSize: '24px',
            color: '#C9A84C',
            direction: 'rtl',
            marginBottom: '1rem',
          }}>
            بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ
          </div>
          <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '13px', color: '#C9A84C', letterSpacing: '0.22em' }}>
            RSVP
          </div>
          <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(28px, 6vw, 38px)', color: '#3D2B1F', fontStyle: 'italic', lineHeight: 1.2 }}>
            Siyav & Rameeza
          </div>
          <div style={{ width: '60px', height: '1px', background: '#C9A84C', margin: '0.8rem auto' }} />
          <div style={{ fontFamily: 'Lato, sans-serif', fontSize: '12px', color: '#6B4C3B', letterSpacing: '0.08em' }}>
            We would love to celebrate with you
          </div>
        </div>

        <div style={{
          background: '#FDFAF7',
          border: '1px solid #EDE4D8',
          padding: '2rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.5rem',
        }}>
          <div>
            <label style={labelStyle}>YOUR FULL NAME</label>
            <input
              type="text"
              placeholder="Enter your name"
              value={form.name}
              onChange={e => set('name', e.target.value)}
              style={inputStyle(errors.name)}
              onFocus={e => e.target.style.borderColor = '#C9A84C'}
              onBlur={e => e.target.style.borderColor = errors.name ? '#C97F92' : '#EDE4D8'}
            />
            {errors.name && <div style={errStyle}>{errors.name}</div>}
          </div>

          <div>
            <label style={labelStyle}>YOUR RELATION TO RAMEEZA</label>
            <select
              value={form.relation}
              onChange={e => set('relation', e.target.value)}
              style={{ ...inputStyle(errors.relation), cursor: 'pointer' }}
            >
              <option value="">Select relation...</option>
              {RELATIONS.map(r => <option key={r} value={r}>{r}</option>)}
            </select>
            {errors.relation && <div style={errStyle}>{errors.relation}</div>}
          </div>

          <div>
            <label style={labelStyle}>WHICH EVENT WILL YOU ATTEND?</label>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              {['Mehndi', 'Nikkah', 'Both'].map(ev => (
                <button
                  key={ev}
                  onClick={() => set('event', ev)}
                  style={{
                    flex: 1,
                    padding: '0.7rem 0.5rem',
                    border: `1px solid ${form.event === ev ? '#C9A84C' : '#EDE4D8'}`,
                    background: form.event === ev ? '#3D2B1F' : '#FDFAF7',
                    color: form.event === ev ? '#F5EFE6' : '#6B4C3B',
                    fontFamily: 'Lato, sans-serif',
                    fontSize: '10px',
                    letterSpacing: '0.12em',
                    cursor: 'pointer',
                    borderRadius: '2px',
                    transition: 'all 0.2s',
                  }}
                >
                  {ev.toUpperCase()}
                </button>
              ))}
            </div>
            {errors.event && <div style={errStyle}>{errors.event}</div>}
          </div>

          <div>
            <label style={labelStyle}>NUMBER OF FAMILY MEMBERS ATTENDING (INCLUDING YOU)</label>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <button
                onClick={() => set('familyCount', Math.max(1, form.familyCount - 1))}
                style={{
                  width: '36px', height: '36px',
                  border: '1px solid #EDE4D8',
                  background: '#FDFAF7',
                  color: '#3D2B1F',
                  fontSize: '18px',
                  cursor: 'pointer',
                  borderRadius: '2px',
                  fontFamily: 'Lato, sans-serif',
                  flexShrink: 0,
                }}
              >−</button>
              <div style={{
                flex: 1,
                textAlign: 'center',
                fontFamily: 'Cormorant Garamond, serif',
                fontSize: '28px',
                color: '#3D2B1F',
              }}>
                {form.familyCount}
              </div>
              <button
                onClick={() => set('familyCount', form.familyCount + 1)}
                style={{
                  width: '36px', height: '36px',
                  border: '1px solid #EDE4D8',
                  background: '#FDFAF7',
                  color: '#3D2B1F',
                  fontSize: '18px',
                  cursor: 'pointer',
                  borderRadius: '2px',
                  fontFamily: 'Lato, sans-serif',
                  flexShrink: 0,
                }}
              >+</button>
            </div>
            {errors.familyCount && <div style={errStyle}>{errors.familyCount}</div>}
          </div>

          <button
            onClick={handleSubmit}
            disabled={submitting}
            style={{
              background: submitting ? '#EDE4D8' : '#3D2B1F',
              color: '#F5EFE6',
              border: 'none',
              padding: '1rem',
              fontFamily: 'Lato, sans-serif',
              fontSize: '11px',
              letterSpacing: '0.22em',
              cursor: submitting ? 'not-allowed' : 'pointer',
              borderRadius: '2px',
              marginTop: '0.5rem',
              transition: 'background 0.3s',
            }}
            onMouseEnter={e => { if (!submitting) e.target.style.background = '#C9A84C' }}
            onMouseLeave={e => { if (!submitting) e.target.style.background = '#3D2B1F' }}
          >
            {submitting ? 'CONFIRMING...' : 'CONFIRM ATTENDANCE'}
          </button>
        </div>

        <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
          <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '13px', color: '#6B4C3B', fontStyle: 'italic' }}>
            Naif Grand Venue, Kasaragod
          </div>
          <div style={{ fontFamily: 'Lato, sans-serif', fontSize: '11px', color: '#C9A84C', letterSpacing: '0.1em', marginTop: '0.3rem' }}>
            4 Sept — Mehndi &nbsp;·&nbsp; 6 Sept — Nikkah
          </div>
        </div>
      </div>
    </div>
  )
}
