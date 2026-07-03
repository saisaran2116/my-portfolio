'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { useState } from 'react'
import { cn } from '@/lib/utils'

const navItems = [
  { name: 'Home', href: '#hero' },
  { name: 'Projects', href: '#projects' },
  { name: 'About', href: '#about' },
  { name: 'Contact', href: '#contact' },
]

export default function FloatingNav() {
  const [activeItem, setActiveItem] = useState('Home')

  return (
    <nav className="fixed top-8 left-1/2 -translate-x-1/2 z-50">
      <div className="flex items-center gap-1 p-1 bg-background/50 backdrop-blur-xl border border-white/10 rounded-full shadow-2xl">
        {navItems.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            onClick={() => setActiveItem(item.name)}
            className={cn(
              "relative px-4 py-2 text-sm font-medium transition-colors rounded-full",
              activeItem === item.name ? "text-primary-foreground" : "text-foreground/60 hover:text-foreground"
            )}
          >
            {activeItem === item.name && (
              <motion.div
                layoutId="nav-pill"
                className="absolute inset-0 bg-primary rounded-full -z-10"
                transition={{ type: "spring", bounce: 0.25, duration: 0.5 }}
              />
            )}
            {item.name}
          </Link>
        ))}
      </div>
    </nav>
  )
}
