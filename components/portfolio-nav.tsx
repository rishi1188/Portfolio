'use client'

import { useEffect, useState } from 'react'
import { useTheme } from '@/components/theme-provider'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Menu, Moon, Sun, X } from 'lucide-react'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

export function PortfolioNav({ name }: { name: string }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('about')
  const [mounted, setMounted] = useState(false)
  const reduceMotion = useReducedMotion()
  const { resolvedTheme, setTheme } = useTheme()

  useEffect(() => {
    setMounted(true)
    const sections = links.map(({ href }) => document.querySelector(href)).filter((section): section is Element => section !== null)
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
      if (visible) setActive(visible.target.id)
    }, { rootMargin: '-25% 0px -60% 0px', threshold: [0, 0.25, 0.5] })
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  function closeMenu() {
    setOpen(false)
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/80 bg-background/80 backdrop-blur-xl">
      <nav aria-label="Main navigation" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#about" className="text-sm font-semibold tracking-tight text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring" onClick={closeMenu}>{name.split(' ').at(-1)}<span className="text-accent">.</span></a>
        <div className="hidden items-center gap-1 md:flex">
          {links.map((link) => <a key={link.href} href={link.href} aria-current={active === link.href.slice(1) ? 'page' : undefined} className={`nav-link rounded-lg px-3 py-2 text-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${active === link.href.slice(1) ? 'bg-secondary text-foreground' : 'text-muted-foreground hover:text-foreground'}`}>{link.label}</a>)}
        </div>
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')} className="inline-flex size-10 items-center justify-center rounded-xl border border-border bg-card text-foreground transition-colors hover:bg-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring" aria-label={mounted && resolvedTheme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.span key={mounted && resolvedTheme === 'dark' ? 'sun' : 'moon'} initial={reduceMotion ? false : { opacity: 0, rotate: -45, scale: 0.8 }} animate={{ opacity: 1, rotate: 0, scale: 1 }} exit={reduceMotion ? { opacity: 0 } : { opacity: 0, rotate: 45, scale: 0.8 }} transition={{ duration: reduceMotion ? 0 : 0.3, ease: [0.22, 1, 0.36, 1] }}>
                {mounted && resolvedTheme === 'dark' ? <Sun size={17} aria-hidden="true" /> : <Moon size={17} aria-hidden="true" />}
              </motion.span>
            </AnimatePresence>
          </button>
          <button type="button" onClick={() => setOpen(!open)} className="inline-flex size-10 items-center justify-center rounded-xl border border-border bg-card text-foreground md:hidden" aria-expanded={open} aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}>
            {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </nav>
      {open && <div className="border-t border-border bg-background px-5 py-3 md:hidden">{links.map((link) => <a key={link.href} href={link.href} onClick={closeMenu} className={`block rounded-lg px-3 py-3 text-sm ${active === link.href.slice(1) ? 'text-accent' : 'text-muted-foreground'}`}>{link.label}</a>)}</div>}
    </header>
  )
}
