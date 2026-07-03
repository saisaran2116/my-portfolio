'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Volume2, VolumeX } from 'lucide-react'

export default function BackgroundAudio() {
  const [isMuted, setIsMuted] = useState(true)
  const [hasInteracted, setHasInteracted] = useState(false)
  const audioRef = useRef<HTMLAudioElement>(null)

  useEffect(() => {
    const savedMute = localStorage.getItem('audioMuted')
    if (savedMute !== null) {
      setIsMuted(savedMute === 'true')
    }

    const handleFirstInteraction = () => {
      if (!hasInteracted) {
        setHasInteracted(true)
        if (audioRef.current && !isMuted) {
          audioRef.current.play().catch(e => console.log('Autoplay blocked'))
        }
        cleanup()
      }
    }

    const cleanup = () => {
      window.removeEventListener('mousedown', handleFirstInteraction)
      window.removeEventListener('touchstart', handleFirstInteraction)
    }

    window.addEventListener('mousedown', handleFirstInteraction)
    window.addEventListener('touchstart', handleFirstInteraction)

    return cleanup
  }, [hasInteracted, isMuted])

  const toggleMute = () => {
    if (audioRef.current) {
      const newMuted = !isMuted
      setIsMuted(newMuted)
      audioRef.current.muted = newMuted
      if (!newMuted) {
        audioRef.current.play()
      }
      localStorage.setItem('audioMuted', String(newMuted))
    }
  }

  return (
    <>
      <audio
        ref={audioRef}
        src="https://cdn.pixabay.com/audio/2022/03/10/audio_c8c8a7315b.mp3"
        loop
        muted={isMuted}
      />
      <motion.button
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={toggleMute}
        className="fixed bottom-8 right-8 z-[100] glass p-4 rounded-full text-white/80 hover:text-primary transition-colors glow-primary"
      >
        {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
      </motion.button>
    </>
  )
}
