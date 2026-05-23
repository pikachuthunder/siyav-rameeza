import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function ThankYouPage({ fadeOut }) {
  const navigate = useNavigate()
  const [duaMade, setDuaMade] = useState(false)
  const [duaCount, setDuaCount] = useState(0)

  const handleDua = async () => {
    setDuaMade(true)
    try {
      const existing = await window.storage.get('dua-count').catch(() => null)
      const count = existing ? parseInt(existing.value) + 1 : 1
      setDuaCount(count)
      await window.storage.set('dua-count', String(count))
    } catch {
      setDuaCount(1)
    }
  }

  return (
    <div className="page" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', padding: '3rem 1.5rem' }}>
      <style>{`
        @keyframes fadeUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes bloom { 0% { transform: scale(0.5); opacity: 0; } 60% { transform: scale(1.15); } 100% { transform: scale(1); opacity: 1; } }
        .fade1 { animation: fadeUp 0.8s ease 0.1s both; }
        .fade2 { animation: fadeUp 0.8s ease 0.4s both; }
        .fade3 { animation: fadeUp 0.8s ease 0.7s both; }
        .fade4 { animation: fadeUp 0.8s ease 1.0s both; }
        .bloom { animation: bloom 0.6s cubic-bezier(0.34,1.56,0.64,1) both; }
      `}</style>

      <div style={{ width: '100%', maxWidth: '520px', textAlign: 'center' }}>

        <div className="fade1" style={{ marginBottom: '1rem' }}>
          <div style={{
            fontFamily: "'Noto Nastaliq Urdu', serif",
            fontSize: '22px',
            color: '#C9A84C',
            direction: 'rtl',
          }}>
            بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ
          </div>
        </div>

        <div className="fade2" style={{ marginBottom: '2rem' }}>
          <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '13px', color: '#C9A84C', letterSpacing: '0.22em', marginBottom: '0.5rem' }}>
            JAZAKALLAH KHAIR
          </div>
          <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(30px, 7vw, 44px)', color: '#3D2B1F', fontStyle: 'italic', lineHeight: 1.2 }}>
            Your attendance<br />means the world
          </div>
          <div style={{ width: '60px', height: '1px', background: '#C9A84C', margin: '1rem auto' }} />
          <div style={{ fontFamily: 'Lato, sans-serif', fontSize: '13px', color: '#6B4C3B', lineHeight: 1.8 }}>
            We have received your RSVP and look forward<br />to celebrating with you at Naif Grand Venue.
          </div>
        </div>

        <div className="fade3" style={{
          background: '#FDFAF7',
          border: '1px solid #EDE4D8',
          padding: '2rem 2rem',
          marginBottom: '2rem',
          position: 'relative',
        }}>
          <div style={{
            position: 'absolute', top: '8px', left: '8px',
            width: '16px', height: '16px',
            borderTop: '1px solid #C9A84C', borderLeft: '1px solid #C9A84C',
          }} />
          <div style={{
            position: 'absolute', top: '8px', right: '8px',
            width: '16px', height: '16px',
            borderTop: '1px solid #C9A84C', borderRight: '1px solid #C9A84C',
          }} />
          <div style={{
            position: 'absolute', bottom: '8px', left: '8px',
            width: '16px', height: '16px',
            borderBottom: '1px solid #C9A84C', borderLeft: '1px solid #C9A84C',
          }} />
          <div style={{
            position: 'absolute', bottom: '8px', right: '8px',
            width: '16px', height: '16px',
            borderBottom: '1px solid #C9A84C', borderRight: '1px solid #C9A84C',
          }} />

          <div style={{ fontFamily: 'Lato, sans-serif', fontSize: '10px', color: '#C9A84C', letterSpacing: '0.22em', marginBottom: '1.2rem' }}>
            DUA FOR THE COUPLE
          </div>

          <div style={{
            fontFamily: "'Noto Nastaliq Urdu', serif",
            fontSize: 'clamp(18px, 4vw, 26px)',
            color: '#3D2B1F',
            direction: 'rtl',
            lineHeight: 2,
            marginBottom: '1.2rem',
          }}>
            بَارَكَ اللَّهُ لَكَ وَبَارَكَ عَلَيْكَ
            <br />
            وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ
          </div>

          <div style={{ width: '40px', height: '1px', background: '#EDE4D8', margin: '0 auto 1rem' }} />

          <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '15px', color: '#6B4C3B', fontStyle: 'italic', lineHeight: 1.7 }}>
            "May Allah bless you and shower His blessings upon you,<br />
            and join you together in goodness."
          </div>

          <div style={{ width: '40px', height: '1px', background: '#EDE4D8', margin: '1.2rem auto 1rem' }} />

          <div style={{ fontFamily: 'Lato, sans-serif', fontSize: '12px', color: '#6B4C3B', lineHeight: 1.8, letterSpacing: '0.03em' }}>
            Please keep <span style={{ color: '#3D2B1F', fontStyle: 'italic', fontFamily: 'Cormorant Garamond, serif', fontSize: '14px' }}>Siyav & Rameeza</span> in your duas<br />
            as they begin this beautiful journey together.
          </div>
        </div>

        <div className="fade4">
          {!duaMade ? (
            <button
              onClick={handleDua}
              style={{
                background: '#3D2B1F',
                color: '#F5EFE6',
                border: 'none',
                padding: '1rem 2.5rem',
                fontFamily: 'Lato, sans-serif',
                fontSize: '11px',
                letterSpacing: '0.2em',
                cursor: 'pointer',
                borderRadius: '2px',
                transition: 'background 0.3s',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.6rem',
              }}
              onMouseEnter={e => e.currentTarget.style.background = '#C9A84C'}
              onMouseLeave={e => e.currentTarget.style.background = '#3D2B1F'}
            >
              <span style={{ fontSize: '16px' }}>🤲</span>
              I MADE DUA FOR THEM
            </button>
          ) : (
            <div className="bloom" style={{
              background: '#FDFAF7',
              border: '1px solid #C9A84C',
              padding: '1.2rem 2rem',
              display: 'inline-block',
              borderRadius: '2px',
            }}>
              <div style={{ fontSize: '22px', marginBottom: '0.4rem' }}>🤲</div>
              <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '18px', color: '#C9A84C', fontStyle: 'italic' }}>
                Ameen, Jazakallah Khair
              </div>
              <div style={{ fontFamily: 'Lato, sans-serif', fontSize: '11px', color: '#6B4C3B', letterSpacing: '0.05em', marginTop: '0.3rem' }}>
                May your dua be accepted
              </div>
            </div>
          )}
        </div>

        <div style={{ marginTop: '2.5rem', fontFamily: 'Cormorant Garamond, serif', fontSize: '13px', color: '#6B4C3B', fontStyle: 'italic' }}>
          With love · Naif Grand Venue · September 2026
        </div>

        <button
          onClick={() => { if (fadeOut) fadeOut(); setTimeout(() => navigate('/'), 800) }}
          style={{
            marginTop: '1rem',
            background: 'transparent',
            border: 'none',
            fontFamily: 'Lato, sans-serif',
            fontSize: '10px',
            color: '#C9A84C',
            letterSpacing: '0.15em',
            cursor: 'pointer',
            textDecoration: 'underline',
            textUnderlineOffset: '3px',
          }}
        >
          BACK TO HOME
        </button>
      </div>
    </div>
  )
}