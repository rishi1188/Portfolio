'use client'

import { useState } from 'react'
import { motion, useReducedMotion, useScroll } from 'framer-motion'
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Copy, Github, Linkedin, Mail, Sparkles } from 'lucide-react'
import type { PortfolioData } from '@/v0-cms.config'

function Reveal({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const reduceMotion = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.32, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

function SectionHeading({ eyebrow, title, detail }: { eyebrow: string; title: string; detail?: string }) {
  return (
    <div className="mb-10 max-w-2xl">
      <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-accent">{eyebrow}</p>
      <h2 className="text-balance font-sans text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">{title}</h2>
      {detail && <p className="mt-4 text-base leading-7 text-muted-foreground">{detail}</p>}
    </div>
  )
}

export function PortfolioSections({ data }: { data: PortfolioData }) {
  const [copied, setCopied] = useState(false)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll()

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(data.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${data.email}`
    }
  }

  return (
    <>
      <motion.div aria-hidden="true" className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left gradient-surface" style={{ scaleX: scrollYProgress }} />
      <motion.main initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}>
      <section id="about" className="relative scroll-mt-28 overflow-hidden px-5 pb-20 pt-32 sm:px-8 sm:pb-28 sm:pt-40">
        <div className="hero-glow pointer-events-none absolute right-[10%] top-28 size-72 rounded-full blur-3xl" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1fr_280px]">
          <div>
            <Reveal>
              <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-3 py-1.5 text-xs text-muted-foreground shadow-sm">
                <span className="size-1.5 rounded-full bg-accent" /> {data.role}
              </p>
              <h1 aria-label={data.name} className="max-w-4xl text-balance text-5xl font-semibold leading-[1.05] tracking-[-0.055em] text-foreground sm:text-6xl lg:text-7xl">
                {data.name.split(' ').map((word, index, words) => <motion.span key={`${word}-${index}`} aria-hidden="true" className={`mr-[0.22em] inline-block ${index === words.length - 1 ? 'gradient-text' : ''}`} initial={reduceMotion ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.32, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}>{word}</motion.span>)}<span aria-hidden="true" className="gradient-text">.</span>
              </h1>
              <p className="mt-6 max-w-2xl text-xl leading-8 text-muted-foreground sm:text-2xl">{data.summary}</p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href="#projects" className="gradient-button inline-flex min-h-12 items-center gap-2 rounded-xl px-5 text-sm font-medium shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">
                  View projects <ArrowDown size={16} aria-hidden="true" />
                </a>
                <a href="#contact" className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-border bg-card px-5 text-sm font-medium text-foreground transition-colors hover:bg-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">
                  Contact me <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.12} className="mx-auto">
            <div className="relative flex size-52 items-center justify-center rounded-[2.5rem] border border-border bg-card shadow-2xl shadow-accent/10 sm:size-60">
              <div className="absolute inset-2 rounded-[2rem] border border-border/70" aria-hidden="true" />
              <span className="font-sans text-7xl font-semibold tracking-[-0.08em] text-accent">TR</span>
              <Sparkles className="absolute right-7 top-7 text-accent" size={18} aria-hidden="true" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="px-5 pb-24 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <div className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
              {data.stats.map((stat) => (
                <div key={stat.label} className="bg-card px-6 py-6 sm:px-7">
                  <p className="font-sans text-3xl font-semibold tracking-tight text-foreground">{stat.value}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal className="mt-20 max-w-3xl">
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-accent">A little about me</p>
            <p className="text-pretty text-lg leading-8 text-muted-foreground">{data.about}</p>
          </Reveal>
        </div>
      </section>

      <section id="projects" className="scroll-mt-24 border-y border-border bg-card/40 px-5 py-24 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <Reveal><SectionHeading eyebrow="Selected work" title="Built to solve real problems." detail="A couple of projects where the interesting part was making the result reliable, not just making it work once." /></Reveal>
          <div className="grid gap-5 lg:grid-cols-2">
            {data.projects.map((project, index) => (
              <Reveal key={project.title} delay={index * 0.08}>
                <article className="project-card flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8" onPointerMove={(event) => { const bounds = event.currentTarget.getBoundingClientRect(); event.currentTarget.style.setProperty('--pointer-x', `${event.clientX - bounds.left}px`); event.currentTarget.style.setProperty('--pointer-y', `${event.clientY - bounds.top}px`) }}>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="mb-3 font-mono text-xs text-muted-foreground">{project.period} · PROJECT</p>
                      <h3 className="text-2xl font-semibold tracking-tight text-foreground">{project.title}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{project.subtitle}</p>
                    </div>
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-secondary text-accent" aria-hidden="true"><Sparkles size={17} /></span>
                  </div>
                  <ul className="mt-7 flex flex-col gap-3">
                    {project.bullets.map((bullet) => <li key={bullet} className="flex gap-3 text-sm leading-6 text-muted-foreground"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />{bullet}</li>)}
                  </ul>
                  <div className="mt-7 flex flex-wrap gap-2">
                    {project.tools.map((tool) => <span key={tool} className="rounded-full border border-border bg-background px-3 py-1.5 text-xs text-muted-foreground">{tool}</span>)}
                  </div>
                  <div className="mt-auto flex gap-3 pt-8">
                    <span aria-disabled="true" className="inline-flex min-h-10 cursor-not-allowed items-center gap-2 rounded-lg border border-border px-3 text-sm text-muted-foreground/70">Live demo unavailable</span>
                    <a href={project.githubUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-secondary px-3 text-sm text-foreground transition-colors hover:bg-secondary/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"><Github size={15} aria-hidden="true" /> GitHub <ArrowUpRight size={14} aria-hidden="true" /></a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="experience" className="scroll-mt-24 px-5 py-24 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <Reveal><SectionHeading eyebrow="Experience" title="Quality starts with asking better questions." /></Reveal>
          <div className="timeline-line max-w-3xl pl-6 sm:pl-8">
            {data.experience.map((item, index) => (
              <Reveal key={`${item.company}-${item.role}`} delay={index * 0.08}>
                <article className="relative pb-4">
                  <span className="timeline-dot absolute -left-[1.9rem] top-1.5 size-3 rounded-full border-2 border-accent bg-background sm:-left-[2.4rem]" aria-hidden="true" />
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                    <div><h3 className="text-xl font-semibold text-foreground">{item.role}</h3><p className="mt-1 text-sm text-muted-foreground">{item.company} · {item.type}</p></div>
                    <p className="font-mono text-xs text-muted-foreground">{item.period}</p>
                  </div>
                  <ul className="mt-5 flex flex-col gap-3">
                    {item.bullets.map((bullet) => <li key={bullet} className="text-sm leading-6 text-muted-foreground">{bullet}</li>)}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="skills" className="scroll-mt-24 border-y border-border bg-card/40 px-5 py-24 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <Reveal><SectionHeading eyebrow="Toolkit" title="Skills I reach for." /></Reveal>
          <div className="grid gap-4 md:grid-cols-2">
            {data.skillGroups.map((group, index) => (
              <Reveal key={group.name} delay={index * 0.08}>
                <article className="h-full rounded-2xl border border-border bg-card p-6 sm:p-7">
                  <h3 className="text-sm font-semibold text-foreground">{group.name}</h3>
                  <div className="mt-4 flex flex-wrap gap-2">{group.skills.map((skill) => <span key={skill} className="skill-badge rounded-lg border border-border bg-background px-3 py-2 text-sm text-muted-foreground">{skill}</span>)}</div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="education" className="scroll-mt-24 px-5 py-24 sm:px-8">
        <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-[1fr_1fr]">
          <div>
            <Reveal><SectionHeading eyebrow="Education" title="Learning by building." /></Reveal>
            <div className="flex flex-col gap-3">
              {data.education.map((item, index) => <Reveal key={item.institution} delay={index * 0.08}><article className="rounded-2xl border border-border bg-card p-5"><div className="flex flex-wrap items-start justify-between gap-2"><h3 className="font-semibold text-foreground">{item.institution}</h3>{item.period && <span className="font-mono text-xs text-muted-foreground">{item.period}</span>}</div><p className="mt-1 text-sm text-muted-foreground">{item.program} · {item.location}</p>{item.result && <p className="mt-3 text-sm font-medium text-accent">{item.result}</p>}</article></Reveal>)}
            </div>
            <Reveal className="mt-8"><article className="rounded-2xl border border-border bg-card p-5"><p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">Community</p>{data.activities.map((activity) => <div key={activity.title} className="mt-4"><div className="flex flex-wrap justify-between gap-2"><h3 className="font-semibold text-foreground">{activity.title}</h3><span className="font-mono text-xs text-muted-foreground">{activity.period}</span></div><p className="mt-2 text-sm leading-6 text-muted-foreground">{activity.detail}</p></div>)}</article></Reveal>
          </div>
          <div>
            <Reveal><SectionHeading eyebrow="Certifications" title="Curiosity, made concrete." /></Reveal>
            <div className="flex flex-col gap-3">
              {data.certifications.map((cert, index) => <Reveal key={cert.name} delay={index * 0.08}><article className="flex items-start justify-between gap-4 rounded-2xl border border-border bg-card p-5"><div><h3 className="font-medium leading-6 text-foreground">{cert.name}</h3><p className="mt-1 text-sm text-muted-foreground">{cert.issuer}</p></div><span className="shrink-0 rounded-full bg-secondary px-3 py-1 text-xs text-muted-foreground">{cert.date}</span></article></Reveal>)}
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="scroll-mt-24 px-5 pb-24 pt-12 sm:px-8">
        <Reveal>
          <div className="mx-auto max-w-6xl overflow-hidden rounded-3xl border border-border bg-card px-6 py-12 text-center shadow-xl shadow-accent/5 sm:px-12 sm:py-16">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">Contact</p>
            <h2 className="mx-auto mt-4 max-w-2xl text-balance text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">Have a thoughtful problem to solve?</h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-muted-foreground">Reach out by email or connect with me on GitHub and LinkedIn.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a href={`mailto:${data.email}`} className="gradient-button inline-flex min-h-12 items-center gap-2 rounded-xl px-5 text-sm font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"><Mail size={16} aria-hidden="true" /> Email me <ArrowRight size={16} aria-hidden="true" /></a>
              <button type="button" onClick={copyEmail} className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-border bg-background px-5 text-sm font-medium text-foreground transition-colors hover:bg-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring" aria-live="polite">
                {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}{copied ? 'Copied!' : 'Copy email'}
              </button>
            </div>
            <div className="mt-8 flex justify-center gap-3">
              {data.links.map((link) => <a key={link.label} href={link.url} target="_blank" rel="noreferrer" className="inline-flex min-h-10 items-center gap-2 rounded-lg px-3 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring" aria-label={`Open ${link.label}`}>
                {link.label === 'GitHub' ? <Github size={16} aria-hidden="true" /> : link.label === 'LinkedIn' ? <Linkedin size={16} aria-hidden="true" /> : <ArrowUpRight size={16} aria-hidden="true" />}{link.label}
              </a>)}
            </div>
          </div>
        </Reveal>
      </section>
        </motion.main>
    </>
  )
}
