'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'

const navItems = [
  { name: 'Home', href: '#hero' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Experience', href: '#experience' },
  { name: 'Achievements', href: '#achievements' },
  { name: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('Home')

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
      
      // Basic scroll spy
      const sections = navItems.map(item => item.href.substring(1))
      for (const sectionId of sections.reverse()) {
        const element = document.getElementById(sectionId)
        if (element && element.getBoundingClientRect().top < 100) {
          setActiveSection(navItems.find(item => item.href === `#${sectionId}`)?.name || 'Home')
          break
        }
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] flex justify-center p-6 transition-all duration-300">
      <motion.div
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className={cn(
          "glass flex items-center gap-2 px-6 py-3 rounded-full transition-all duration-300",
          isScrolled ? "py-2 scale-90" : "py-3"
        )}
      >
        {navItems.map((item) => (
          <a
            key={item.name}
            href={item.href}
            onClick={(e) => {
              e.preventDefault()
              document.querySelector(item.href)?.scrollIntoView({ behavior: 'smooth' })
            }}
            className={cn(
              "relative px-4 py-1.5 text-sm font-medium transition-colors hover:text-primary",
              activeSection === item.name ? "text-primary" : "text-white/70"
            )}
          >
            {item.name}
            {activeSection === item.name && (
              <motion.div
                layoutId="nav-underline"
                className="absolute bottom-0 left-4 right-4 h-0.5 bg-primary rounded-full"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
          </a>
        ))}
      </motion.div>
    </nav>
  )
}
