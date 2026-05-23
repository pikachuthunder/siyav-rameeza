import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useState, useEffect, useRef } from 'react'
import HomePage from './pages/HomePage'
import RSVPPage from './pages/RSVPPage'
import ThankYouPage from './pages/ThankYouPage'
import AdminPage from './pages/AdminPage'
import './index.css'
import weddingSong from './assets/wedding-song.mp3'
const weddingSong = '/src/assets/wedding-song.mp3'

function AudioProvider({ children }) {
  const audioRef = useRef(null)
  const [started, setStarted] = useState(false)

  const startMusic = () => {
    if (started) return
    audioRef.current = new Audio(weddingSong)
    audioRef.current.loop = true
    audioRef.current.volume = 0.5
    audioRef.current.play().catch(() => {})
    setStarted(true)
  }

  const fadeOut = () => {
    if (!audioRef.current) return
    const audio = audioRef.current
    const fade = setInterval(() => {
      if (audio.volume > 0.05) {
        audio.volume = Math.max(0, audio.volume - 0.05)
      } else {
        audio.pause()
        clearInterval(fade)
      }
    }, 80)
  }

  return children({ startMusic, fadeOut, musicStarted: started })
}

export default function App() {
  const audioRef = useRef(null)
  const [musicStarted, setMusicStarted] = useState(false)

  const startMusic = () => {
    if (musicStarted) return
    audioRef.current = new Audio(weddingSong)
    audioRef.current.loop = true
    audioRef.current.volume = 0.5
    audioRef.current.play().catch(() => {})
    setMusicStarted(true)
  }

  const fadeOut = () => {
    if (!audioRef.current) return
    const audio = audioRef.current
    const fade = setInterval(() => {
      if (audio.volume > 0.05) {
        audio.volume = Math.max(0, audio.volume - 0.05)
      } else {
        audio.pause()
        clearInterval(fade)
      }
    }, 80)
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage startMusic={startMusic} fadeOut={fadeOut} />} />
        <Route path="/rsvp" element={<RSVPPage />} />
        <Route path="/thankyou" element={<ThankYouPage fadeOut={fadeOut} />} />
        <Route path="/admin" element={<AdminPage />} />
      </Routes>
    </BrowserRouter>
  )
}