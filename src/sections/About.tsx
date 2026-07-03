'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

import { TypographyH1, TypographyH2, TypographyP, TypographyCaption } from '@/components/Typography'

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null)
  const leftRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (containerRef.current && leftRef.current) {
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom bottom',
        pin: leftRef.current,
        pinSpacing: false,
      })
    }
  }, [])

  return (
    <section id="about" ref={containerRef} className="relative flex flex-col lg:flex-row">
      {/* Left Side: Pinned Image */}
      <div 
        ref={leftRef}
        className="hidden lg:block lg:w-1/2 h-screen overflow-hidden"
      >
        <img 
          src="https://images.unsplash.com/photo-1666555038185-8323c553de64?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwxfHxicmFzc3klMjBtZXRhbGxpYyUyMHRleHR1cmV8ZW58MHx8fHwxNzgzMDk4NDgwfDA&ixlib=rb-4.1.0&q=85" 
          alt="Brassy Metallic Texture"
          className="w-full h-full object-cover grayscale contrast-125 hover:grayscale-0 transition-all duration-700"
        />
      </div>

      {/* Right Side: Narrative */}
      <div className="w-full lg:w-1/2 p-8 md:p-16 lg:p-24 space-y-24">
        <div className="space-y-8">
          <TypographyH1 className="uppercase tracking-tighter">
            Digital <br />
            <span className="text-primary italic">Alchemist</span>
          </TypographyH1>
          <TypographyP className="text-xl max-w-lg">
            I build digital systems that bridge the gap between technical complexity and editorial elegance. 
            My work is defined by high visual tension and smooth, deliberate motion.
          </TypographyP>
        </div>

        <div className="space-y-8">
          <TypographyH2>PHILOSOPHY</TypographyH2>
          <TypographyP className="max-w-lg">
            Minimalism is not the absence of things, but the perfect amount of them. 
            Every pixel, every frame of motion must serve a purpose. I don&apos;t just write code; 
            I craft digital atmospheres.
          </TypographyP>
        </div>

        <div className="space-y-8">
          <TypographyH2>EXPERIENCE</TypographyH2>
          <div className="space-y-6">
            {[
              { year: '2023 - Present', role: 'Senior Frontend Engineer', company: 'Digital Agency' },
              { year: '2021 - 2023', role: 'UI Developer', company: 'Creative Studio' },
              { year: '2019 - 2021', role: 'Web Designer', company: 'Freelance' }
            ].map((job) => (
              <div key={job.role} className="flex flex-col md:flex-row md:items-center gap-2 md:gap-8 border-b border-white/10 pb-4">
                <TypographyCaption className="text-primary whitespace-nowrap">{job.year}</TypographyCaption>
                <TypographyP className="font-bold text-foreground opacity-100">{job.role}</TypographyP>
                <TypographyP className="text-sm opacity-50">{job.company}</TypographyP>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
