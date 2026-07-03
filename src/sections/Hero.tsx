'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

import { TypographyDisplay, TypographyP, TypographyCaption } from '@/components/Typography'

export default function Hero() {
  const headlineRef = useRef<HTMLHeadingElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    video.volume = 1.0
    
    // Start muted IMMEDIATELY to satisfy browser policies and avoid NotAllowedError
    const startMuted = async () => {
      video.muted = true
      try {
        await video.play()
        console.log("Muted autoplay started")
      } catch (err) {
        console.log("Muted autoplay blocked, waiting for interaction")
      }
    }

    const handleInteraction = () => {
      if (video.muted || video.paused || video.ended) {
        video.muted = false
        // If it finished while muted, restart it
        if (video.ended) {
          video.currentTime = 0
        }
        video.play().then(() => {
          console.log("Audio activated via interaction")
          cleanup()
        }).catch(e => {
          // If unmuted play still fails, we don't show a big error
          console.log("Interaction play failed, keeping muted:", e)
        })
      }
    }

    const cleanup = () => {
      window.removeEventListener('mousedown', handleInteraction)
      window.removeEventListener('touchstart', handleInteraction)
      window.removeEventListener('keydown', handleInteraction)
      window.removeEventListener('wheel', handleInteraction)
    }

    startMuted()

    window.addEventListener('mousedown', handleInteraction)
    window.addEventListener('touchstart', handleInteraction)
    window.addEventListener('keydown', handleInteraction)
    window.addEventListener('wheel', handleInteraction)

    if (headlineRef.current) {
      gsap.to(headlineRef.current, {
        y: -150,
        ease: 'none',
        scrollTrigger: {
          trigger: '#hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
    }

    return cleanup
  }, [])

  return (
    <section 
      id="hero" 
      className="relative min-h-screen flex flex-col justify-end p-8 md:p-16 lg:p-24 overflow-hidden"
    >
      {/* Video Background */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <video
          ref={videoRef}
          src="/hero-bg.mp4"
          preload="auto"
          muted={true}
          playsInline
          className="w-full h-full object-cover opacity-20 grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/50" />
      </div>

      <div className="relative z-10 max-w-7xl">
        <TypographyDisplay 
          className="leading-[0.8] mb-8"
        >
          <span ref={headlineRef} className="block">
            CRAFTING <br />
            <span className="italic text-accent">DIGITAL</span> <br />
            TENSION
          </span>
        </TypographyDisplay>
        
        <div className="max-w-md mt-12 space-y-4">
          <TypographyP>
            Frontend developer specializing in high-tension, minimalist digital experiences. 
            Blending technical precision with editorial aesthetics.
          </TypographyP>
          <div className="flex items-center gap-4">
            <span className="h-px w-12 bg-primary"></span>
            <TypographyCaption className="text-primary">Based in Earth</TypographyCaption>
          </div>
        </div>
      </div>
    </section>
  )
}
