'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'

const projects = [
  {
    id: 1,
    title: 'NEO-FINANCE',
    category: 'Fintech / App',
    image: 'https://images.unsplash.com/photo-1483366774565-c783b9f70e2c?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwYWJzdHJhY3QlMjBhcmNoaXRlY3R1cmFsJTIwY29tcG9zaXRpb258ZW58MHx8fHwxNzgzMDk4NDc2fDA&ixlib=rb-4.1.0&q=85',
    attribution: 'Kimon Maritz on Unsplash'
  },
  {
    id: 2,
    title: 'ARCHI-VISUAL',
    category: 'Design / Web',
    image: 'https://images.unsplash.com/photo-1632667680404-572c57873c21?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwYWJzdHJhY3QlMjBhcmNoaXRlY3R1cmFsJTIwY29tcG9zaXRpb258ZW58MHx8fHwxNzgzMDk4NDc2fDA&ixlib=rb-4.1.0&q=85',
    attribution: 'David Underland on Unsplash'
  },
  {
    id: 3,
    title: 'E-COMMERCE',
    category: 'Retail / Platform',
    image: 'https://images.unsplash.com/photo-1576831371356-d6e9411ae501?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwYWJzdHJhY3QlMjBhcmNoaXRlY3R1cmFsJTIwY29tcG9zaXRpb258ZW58MHx8fHwxNzgzMDk4NDc2fDA&ixlib=rb-4.1.0&q=85',
    attribution: 'Anatolii Nesterov on Unsplash'
  }
]

import { TypographyH1, TypographyP, TypographyCaption } from '@/components/Typography'

export default function Projects() {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null)

  return (
    <section id="projects" className="relative py-24 md:py-32 lg:py-48 px-8 md:px-16 lg:px-24">
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-24">
        {/* Left Side: Images (Revealed on Hover) */}
        <div className="hidden lg:block relative h-[600px]">
          <AnimatePresence>
            {hoveredProject !== null && (
              <motion.div
                key={hoveredProject}
                initial={{ clipPath: 'inset(0 100% 0 0)', opacity: 0 }}
                animate={{ clipPath: 'inset(0 0 0 0)', opacity: 1 }}
                exit={{ clipPath: 'inset(0 100% 0 0)', opacity: 0 }}
                transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
                className="absolute inset-0 -ml-24"
              >
                <img
                  src={projects.find(p => p.id === hoveredProject)?.image}
                  alt={projects.find(p => p.id === hoveredProject)?.attribution}
                  className="w-full h-full object-cover grayscale contrast-125"
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right Side: Project Titles */}
        <div className="flex flex-col justify-center space-y-12">
          {projects.map((project) => (
            <div
              key={project.id}
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
              className="group cursor-pointer"
            >
              <div className="flex items-baseline gap-4 mb-2">
                <TypographyCaption className="text-primary">0{project.id}</TypographyCaption>
                <TypographyH1 className={cn(
                  "transition-subtle group-hover:text-accent group-hover:italic",
                  hoveredProject !== null && hoveredProject !== project.id ? "opacity-30" : "opacity-100"
                )}>
                  {project.title}
                </TypographyH1>
              </div>
              <TypographyP className="ml-12">{project.category}</TypographyP>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
