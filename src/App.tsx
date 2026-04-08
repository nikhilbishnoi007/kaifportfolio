import React, { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Navbar, type NavSection } from './components/Navbar'
import { Footer } from './components/Footer'
import { useActiveSection } from './hooks/useActiveSection'
import { useTheme } from './hooks/useTheme'
import { navigation } from './data/navigation'
import { HeroSection } from './sections/HeroSection'
import { AboutSection } from './sections/AboutSection'
import { PortfolioSection } from './sections/PortfolioSection'
import { ServicesSection } from './sections/ServicesSection'
import { TestimonialsSection } from './sections/TestimonialsSection'
import { ContactSection } from './sections/ContactSection'

function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export default function App() {
  const { themeReady } = useTheme()

  const sections: NavSection[] = useMemo(() => navigation.map(s => ({ id: s.id, label: s.label })), [])
  const activeId = useActiveSection(sections.map(s => s.id))

  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    document.title = 'Kaif | Graphic Designer Portfolio'
    setMounted(true)
  }, [])

  return (
    <div className="min-h-screen bg-white dark:bg-ink">
      {themeReady ? (
        <>
          <Navbar activeId={activeId} sections={sections} onNavigate={id => scrollToId(id)} />
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={mounted ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
          >
            <main className="pt-2">
              <HeroSection />
              <AboutSection />
              <PortfolioSection />
              <ServicesSection />
              <TestimonialsSection />
              <ContactSection />
            </main>
            <Footer />
          </motion.div>
        </>
      ) : (
        <div className="min-h-screen bg-white dark:bg-ink" />
      )}
    </div>
  )
}

