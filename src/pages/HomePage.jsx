import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import couple1 from '../assets/couple1.jpeg'

const photos = [
  { src: couple1, alt: 'Siyav & Rameeza' },
]

export default function HomePage({ startMusic, fadeOut }) {
  const navigate = useNavigate()
  const [entered, setEntered] = useState(false)
  const [started, setStarted] = useState(false)
  const [currentPhoto, setCurrentPhoto] = useState(0)
  const [fading, setFading] = useState(false)
  const [showReveal, setShowReveal] = useState(false)
  const timerRef = useRef(null)

  useEffect(() => {
    if (!started || showReveal) return
    timerRef.current = setInterval(() => {
      setFading(true)
      setTimeout(() => {
        setCurrentPhoto(prev => {
          const next = prev + 1
          if (next >= photos.length) {
            clearInterval(timerRef.current)
            setShowReveal(true)
            return prev
          }
          return next
        })
        setFading(false)
      }, 300)
    }, 1500)
    return () => clearInterval(timerRef.current)
  }, [started, showReveal])

  const handleEnter = () => {
    setEntered(true)
    startMusic()
  }

  const handleBegin = () => setStarted(true)

  const handleAttend = () => navigate('/rsvp')

  const handleNo = () => {
    fadeOut()
    setTimeout(() => navigate('/thankyou'), 800)
  }

  if (!entered) {
    return (
      <div
        onClick={handleEnter}
        style={{
          minHeight: '100vh',
          background: '#F5EFE6',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '2rem',
          cursor: 'pointer',
        }}
      >
        <style>{`
          @keyframes fadeIn { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
          @keyframes pulse { 0%,100% { opacity: 0.5; transform: scale(1); } 50% { opacity: 1; transform: scale(1.05); } }
          .splash-in { animation: fadeIn 1.2s ease both; }
          .pulse { animation: pulse 2.5s ease infinite; }
        `}</style>

        <div className="splash-in" style={{ textAlign: 'center' }}>
          <div style={{
            fontFamily: "'Noto Nastaliq Urdu', serif",
            fontSize: 'clamp(20px, 5vw, 32px)',
            color: '#C9A84C',
            direction: 'rtl',
            lineHeight: 2,
            marginBottom: '2rem',
          }}>
            بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ
          </div>

          <div style={{
            width: '100%',
            maxWidth: '360px',
            aspectRatio: '3/4',
            overflow: 'hidden',
            border: '1px solid #EDE4D8',
            position: 'relative',
            margin: '0 auto 2rem',
          }}>
            <img
              src={couple1}
              alt="Siyav & Rameeza"
              style={{
                width: '100%', height: '100%',
                objectFit: 'cover', objectPosition: 'top',
                filter: 'sepia(15%) brightness(1.02)',
              }}
            />
            <div style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(to top, rgba(61,43,31,0.5) 0%, transparent 50%)',
            }} />
            <div style={{ position: 'absolute', bottom: '1.5rem', left: 0, right: 0, textAlign: 'center' }}>
              <div style={{
                fontFamily: 'Cormorant Garamond, serif',
                fontSize: 'clamp(28px, 7vw, 42px)',
                color: '#FDFAF7', fontStyle: 'italic',
                textShadow: '0 2px 12px rgba(61,43,31,0.4)',
              }}>
                Siyav & Rameeza
              </div>
              <div style={{
                fontFamily: 'Lato, sans-serif', fontSize: '11px',
                color: '#F2C4CE', letterSpacing: '0.15em', marginTop: '0.3rem',
              }}>
                4 & 6 SEPTEMBER 2026
              </div>
            </div>
          </div>

          <div className="pulse" style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', gap: '0.4rem' }}>
            <div style={{ fontSize: '22px' }}>🔊</div>
            <div style={{ fontFamily: 'Lato, sans-serif', fontSize: '10px', color: '#C9A84C', letterSpacing: '0.25em' }}>
              TAP ANYWHERE TO ENTER
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="page" style={{
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', minHeight: '100vh', padding: '2.5rem 1.5rem',
    }}>
      <style>{`
        @keyframes fadeIn { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes revealUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes shimmer { 0%,100% { opacity: 0.7; } 50% { opacity: 1; } }
        .bismillah { animation: fadeIn 1s ease both; }
        .reveal-card { animation: revealUp 1.2s ease both; }
        .gold-shimmer { animation: shimmer 3s ease infinite; }
      `}</style>

      <div className="bismillah" style={{ textAlign: 'center', marginBottom: '1.8rem' }}>
        <div style={{
          fontFamily: "'Noto Nastaliq Urdu', serif",
          fontSize: 'clamp(20px, 5vw, 32px)',
          color: '#C9A84C', direction: 'rtl', lineHeight: 2,
        }}>
          بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ
        </div>
        <div style={{
          width: '100px', height: '1px',
          background: 'linear-gradient(to right, transparent, #C9A84C, transparent)',
          margin: '0.4rem auto',
        }} />
      </div>

      {!started ? (
        <div style={{
          display: 'flex', flexDirection: 'column', alignItems: 'center',
          gap: '2rem', width: '100%', maxWidth: '440px',
          animation: 'fadeIn 0.8s ease both',
        }}>
          <div style={{
            width: '100%', aspectRatio: '3/4', overflow: 'hidden',
            border: '1px solid #EDE4D8', position: 'relative',
          }}>
            <img src={couple1} alt="Siyav & Rameeza" style={{
              width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top',
              filter: 'sepia(15%) brightness(1.02)',
            }} />
            <div style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(to top, rgba(61,43,31,0.35) 0%, transparent 50%)',
            }} />
            <div style={{ position: 'absolute', bottom: '1.5rem', left: 0, right: 0, textAlign: 'center' }}>
              <div style={{
                fontFamily: 'Cormorant Garamond, serif',
                fontSize: 'clamp(28px, 7vw, 42px)',
                color: '#FDFAF7', fontStyle: 'italic', lineHeight: 1.1,
                textShadow: '0 2px 12px rgba(61,43,31,0.4)',
              }}>
                Siyav & Rameeza
              </div>
            </div>
          </div>
          <button
            onClick={handleBegin}
            style={{
              background: '#3D2B1F', color: '#F5EFE6', border: 'none',
              padding: '1rem 3rem', fontFamily: 'Lato, sans-serif',
              fontSize: '11px', letterSpacing: '0.25em', cursor: 'pointer',
              transition: 'background 0.3s', borderRadius: '2px',
            }}
            onMouseEnter={e => e.currentTarget.style.background = '#C9A84C'}
            onMouseLeave={e => e.currentTarget.style.background = '#3D2B1F'}
          >
            OUR STORY
          </button>
        </div>
      ) : !showReveal ? (
        <div style={{
          width: '100%', maxWidth: '440px',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem',
        }}>
          <div style={{
            width: '100%', aspectRatio: '3/4', overflow: 'hidden',
            border: '1px solid #EDE4D8', position: 'relative', borderRadius: '2px',
          }}>
            <img
              src={photos[currentPhoto].src}
              alt={photos[currentPhoto].alt}
              style={{
                width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top',
                filter: 'sepia(15%) brightness(1.02)',
                opacity: fading ? 0 : 1, transition: 'opacity 0.3s ease',
              }}
            />
            <div style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(to top, rgba(61,43,31,0.3) 0%, transparent 55%)',
              pointerEvents: 'none',
            }} />
            <div style={{ position: 'absolute', bottom: '1.2rem', left: 0, right: 0, textAlign: 'center' }}>
              <div style={{
                fontFamily: 'Cormorant Garamond, serif',
                fontSize: 'clamp(22px, 5vw, 32px)',
                color: '#FDFAF7', fontStyle: 'italic',
                textShadow: '0 2px 10px rgba(61,43,31,0.5)',
              }}>
                Siyav & Rameeza
              </div>
            </div>
            <div style={{ position: 'absolute', top: '12px', left: '12px', right: '12px', display: 'flex', gap: '4px' }}>
              {photos.map((_, i) => (
                <div key={i} style={{
                  flex: 1, height: '2px', borderRadius: '1px',
                  background: i <= currentPhoto ? '#C9A84C' : 'rgba(253,250,247,0.4)',
                  transition: 'background 0.3s',
                }} />
              ))}
            </div>
          </div>
          <div style={{ fontFamily: 'Lato, sans-serif', fontSize: '11px', color: '#6B4C3B', letterSpacing: '0.1em', opacity: 0.6 }}>
            {currentPhoto + 1} of {photos.length}
          </div>
        </div>
      ) : (
        <div className="reveal-card" style={{ width: '100%', maxWidth: '520px', textAlign: 'center' }}>
          <div style={{
            border: '1px solid #C9A84C', padding: '3rem 2.5rem',
            background: '#FDFAF7', position: 'relative',
          }}>
            {[['top','left'],['top','right'],['bottom','left'],['bottom','right']].map(([v,h]) => (
              <div key={v+h} style={{
                position: 'absolute', [v]: '10px', [h]: '10px',
                width: '20px', height: '20px',
                [`border${v.charAt(0).toUpperCase()+v.slice(1)}`]: '1px solid #C9A84C',
                [`border${h.charAt(0).toUpperCase()+h.slice(1)}`]: '1px solid #C9A84C',
              }} />
            ))}

            <div className="gold-shimmer" style={{
              fontFamily: 'Lato, sans-serif', fontSize: '11px',
              color: '#C9A84C', letterSpacing: '0.25em', marginBottom: '1.2rem',
            }}>
              WITH THE BLESSINGS OF ALLAH
            </div>
            <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(36px, 9vw, 56px)', color: '#3D2B1F', fontWeight: 300, lineHeight: 1.05 }}>Siyav</div>
            <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '22px', color: '#C9A84C', fontStyle: 'italic', margin: '0.2rem 0' }}>&amp;</div>
            <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(36px, 9vw, 56px)', color: '#3D2B1F', fontWeight: 300, lineHeight: 1.05 }}>Rameeza</div>

            <div style={{ width: '80px', height: '1px', background: '#C9A84C', margin: '1.5rem auto' }} />
            <div style={{ fontFamily: 'Lato, sans-serif', fontSize: '11px', color: '#C9A84C', letterSpacing: '0.2em', marginBottom: '0.3rem' }}>
              NAIF GRAND VENUE · KASARAGOD
            </div>

            <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', margin: '1.5rem 0 2rem' }}>
              {[
                { label: 'MEHNDI', date: '4th September', year: '2026' },
                { label: 'NIKKAH', date: '6th September', year: '2026' },
              ].map(({ label, date, year }) => (
                <div key={label} style={{ textAlign: 'center' }}>
                  <div style={{ fontFamily: 'Lato, sans-serif', fontSize: '9px', color: '#C9A84C', letterSpacing: '0.2em', marginBottom: '0.3rem' }}>{label}</div>
                  <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '18px', color: '#3D2B1F' }}>{date}</div>
                  <div style={{ fontFamily: 'Lato, sans-serif', fontSize: '10px', color: '#6B4C3B', letterSpacing: '0.05em' }}>{year}</div>
                </div>
              ))}
            </div>

            <div style={{ fontFamily: 'Lato, sans-serif', fontSize: '11px', color: '#6B4C3B', letterSpacing: '0.2em', marginBottom: '1rem' }}>
              WILL YOU ATTEND?
            </div>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
              <button
                onClick={handleAttend}
                style={{
                  background: '#3D2B1F', color: '#F5EFE6', border: 'none',
                  padding: '0.9rem 2.5rem', fontFamily: 'Lato, sans-serif',
                  fontSize: '11px', letterSpacing: '0.22em', cursor: 'pointer',
                  borderRadius: '2px', transition: 'background 0.3s',
                }}
                onMouseEnter={e => e.currentTarget.style.background = '#C9A84C'}
                onMouseLeave={e => e.currentTarget.style.background = '#3D2B1F'}
              >
                YES
              </button>
              <button
                onClick={handleNo}
                style={{
                  background: 'transparent', color: '#6B4C3B',
                  border: '1px solid #EDE4D8', padding: '0.9rem 2.5rem',
                  fontFamily: 'Lato, sans-serif', fontSize: '11px',
                  letterSpacing: '0.22em', cursor: 'pointer',
                  borderRadius: '2px', transition: 'all 0.3s',
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = '#C97F92'; e.currentTarget.style.color = '#C97F92' }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = '#EDE4D8'; e.currentTarget.style.color = '#6B4C3B' }}
              >
                NO
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}