'use client'

const skills = [
  'REACT', 'NEXT.JS', 'TYPESCRIPT', 'TAILWIND CSS', 'GSAP', 'FRAMER MOTION', 'SHADCN/UI', 'ZUSTAND', 'NODE.JS', 'POSTGRESQL'
]

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-accent/5 -rotate-3 scale-110 flex items-center">
        <div className="w-full flex overflow-hidden whitespace-nowrap py-12 border-y-3 border-accent">
          <div className="flex animate-marquee hover-pause whitespace-nowrap">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="flex items-center">
                {skills.map((skill) => (
                  <span 
                    key={skill} 
                    className="type-display text-transparent stroke-accent stroke-1 hover:text-accent transition-colors px-12"
                    style={{ WebkitTextStroke: '1px var(--color-accent)' }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Visual content for spacing */}
      <div className="h-64 md:h-96"></div>
    </section>
  )
}
