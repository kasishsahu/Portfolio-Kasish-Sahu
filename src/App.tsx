import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Blocks,
  Check,
  Code2,
  Command,
  Cpu,
  ExternalLink,
  GraduationCap,
  Layers3,
  Mail,
  Menu,
  MessageSquareText,
  Network,
  Orbit,
  Radio,
  Send,
  X,
} from 'lucide-react'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import {
  achievements,
  education,
  experience,
  projects,
  skillGroups,
  type Project,
  type ProjectCategory,
} from './data/portfolio'

const githubUrl = 'https://github.com/kasishsahu'
const leetcodeUrl = 'https://leetcode.com/u/Kash__10/'
const linkedInUrl = import.meta.env.VITE_LINKEDIN_URL?.trim()
const contactEmail = import.meta.env.VITE_CONTACT_EMAIL?.trim()
const currentYear = new Date().getFullYear()

const navigation = [
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Projects', id: 'projects' },
  { label: 'Experience', id: 'experience' },
  { label: 'Problem solving', id: 'problem-solving' },
  { label: 'Education', id: 'education' },
  { label: 'Contact', id: 'contact' },
]

const filters: Array<'All' | ProjectCategory> = [
  'All',
  'AI / ML',
  'Backend',
  'Real-time',
]

function useActiveSection() {
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const sections = navigation
      .map(({ id }) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null)
    if (!sections.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]) setActiveSection(visible[0].target.id)
      },
      { rootMargin: '-18% 0px -65% 0px', threshold: [0, 0.1, 0.25, 0.5] },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return activeSection
}

function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode
  className?: string
  delay?: number
}) {
  const reducedMotion = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

function SectionHeading({
  eyebrow,
  title,
  note,
}: {
  eyebrow: string
  title: string
  note?: string
}) {
  return (
    <div className="section-heading">
      <div>
        <p className="eyebrow"><span />{eyebrow}</p>
        <h2>{title}</h2>
      </div>
      {note && <p className="section-note">{note}</p>}
    </div>
  )
}

function BrandMark() {
  return (
    <a className="brand" href="#home" aria-label="Kasish Sahu, back to home">
      <span className="brand-mark">K<span>.</span></span>
      <span className="brand-name">Kasish Sahu</span>
    </a>
  )
}

function ProfileSocialIcon({ name }: { name: 'github' | 'linkedin' }) {
  return (
    <svg className="brand-social-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {name === 'github' ? (
        <path
          fill="currentColor"
          d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.49.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.18-3.37-1.18-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1.01.07 1.54 1.04 1.54 1.04.9 1.55 2.35 1.1 2.92.84.09-.65.35-1.1.64-1.35-2.22-.25-4.55-1.11-4.55-4.95 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.58 9.58 0 0 1 5 0c1.9-1.29 2.74-1.02 2.74-1.02.55 1.37.2 2.39.1 2.64.64.7 1.02 1.59 1.02 2.68 0 3.85-2.33 4.69-4.56 4.94.36.31.68.92.68 1.85v2.72c0 .27.18.58.69.48A10 10 0 0 0 22 12c0-5.52-4.48-10-10-10Z"
        />
      ) : (
        <path
          fill="currentColor"
          d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.55V9h3.57v11.45ZM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.73V1.73C24 .77 23.21 0 22.23 0Z"
        />
      )}
    </svg>
  )
}

function SocialLinks({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`social-links${compact ? ' social-links--compact' : ''}`}>
      <a href={githubUrl} target="_blank" rel="noreferrer" aria-label="GitHub profile">
        <ProfileSocialIcon name="github" />
        {!compact && <span>GitHub</span>}
        <span className="sr-only">Opens in a new tab</span>
      </a>
      {linkedInUrl && (
        <a href={linkedInUrl} target="_blank" rel="noreferrer" aria-label="LinkedIn profile">
          <ProfileSocialIcon name="linkedin" />
          {!compact && <span>LinkedIn</span>}
          <span className="sr-only">Opens in a new tab</span>
        </a>
      )}
    </div>
  )
}

function Navigation() {
  const activeSection = useActiveSection()
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen)
    return () => document.body.classList.remove('menu-open')
  }, [menuOpen])

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [])

  return (
    <header className="site-header">
      <div className="nav-shell">
        <BrandMark />
        <button
          type="button"
          className="menu-toggle"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
        <nav
          id="primary-navigation"
          className={`primary-nav${menuOpen ? ' primary-nav--open' : ''}`}
          aria-label="Main navigation"
        >
          {navigation.map(({ label, id }) => (
            <a
              href={`#${id}`}
              key={id}
              className={activeSection === id ? 'nav-link nav-link--active' : 'nav-link'}
              aria-current={activeSection === id ? 'location' : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}
          <a className="nav-cta" href="#contact" onClick={() => setMenuOpen(false)}>
            Let&apos;s talk <ArrowUpRight size={14} />
          </a>
        </nav>
      </div>
    </header>
  )
}

function HeroVisual() {
  const [photoAvailable, setPhotoAvailable] = useState(true)

  return (
    <div className="hero-visual">
      <div className="visual-topline">
        <span>FIELD NOTES / 01</span>
        <span>ENGINEERED WITH INTENT</span>
      </div>
      <div className="visual-grid" />
      <svg className="visual-wiring" viewBox="0 0 540 500" fill="none" aria-hidden="true">
        <path d="M37 106h111l46 46h101" />
        <path d="M382 77h-69l-41 41" />
        <path d="M24 338h117l39-39h64" />
        <path d="M500 356h-92l-49-49" />
        <path d="M95 432v-49l58-58" />
        <path d="M438 144h-60l-38 38" />
        <circle cx="37" cy="106" r="3" /><circle cx="382" cy="77" r="3" />
        <circle cx="24" cy="338" r="3" /><circle cx="500" cy="356" r="3" />
        <circle cx="95" cy="432" r="3" /><circle cx="438" cy="144" r="3" />
      </svg>
      <div className="visual-crosshair visual-crosshair--one" />
      <div className="visual-crosshair visual-crosshair--two" />
      <div className="orbit orbit--outer"><span /><i /></div>
      <div className="orbit orbit--inner"><span /><i /></div>
      <div className="visual-core">
        <div className="core-ring">
          {photoAvailable ? (
            <img
              className="hero-portrait"
              src="/profile.jpg"
              alt="Portrait of Kasish Sahu"
              onError={() => setPhotoAvailable(false)}
            />
          ) : (
            <span className="portrait-missing" aria-label="Add your photo at public/profile.jpg">KS</span>
          )}
        </div>
        <div className="core-caption">IDEAS → SYSTEMS</div>
      </div>
      <div className="visual-chip visual-chip--vision"><Cpu size={13} /> INTELLIGENCE</div>
      <div className="visual-chip visual-chip--systems"><Network size={13} /> SYSTEMS</div>
      <div className="visual-chip visual-chip--code"><Code2 size={13} /> SOFTWARE</div>
      <div className="visual-bottomline">
        <span>01 — 03</span>
        <span>BUILD · ITERATE · IMPROVE</span>
      </div>
    </div>
  )
}

function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-main">
        <Reveal className="hero-copy">
          <div className="availability">
            <span className="availability-dot" />
            OPEN TO OPPORTUNITIES
          </div>
          <p className="hero-overline">ENGINEERING SOFTWARE / AI &amp; ML</p>
          <h1 className="hero-name">Kasish Sahu</h1>
          <p className="hero-role">Software Engineer <span>|</span> AI/ML Developer</p>
          <p className="hero-description">
            I&apos;m an ECE student at NIT Silchar building backend-first software and AI-powered
            applications. I enjoy turning complex ideas into scalable, dependable systems.
          </p>
          <div className="hero-actions">
            <a className="button button--primary" href="#projects">
              View projects <ArrowDownRight size={17} />
            </a>
            <a className="button button--secondary" href="/Kasish-Sahu-Resume.pdf" download>
              Download resume <ArrowDown size={16} />
            </a>
            <a className="button button--tertiary" href="#contact">
              Contact me <ArrowUpRight size={16} />
            </a>
          </div>
          <SocialLinks />
        </Reveal>
        <Reveal className="hero-art-wrap" delay={0.12}>
          <HeroVisual />
        </Reveal>
      </div>
      <div className="hero-footer">
        <span>ECE @ NIT SILCHAR <span className="footer-separator">/</span> 2023—2027</span>
        <a href="#about">SCROLL TO EXPLORE <ArrowDown size={13} /></a>
        <span>ASSAM, INDIA</span>
      </div>
    </section>
  )
}

function AboutSection() {
  return (
    <section className="page-section about-section" id="about">
      <div className="content-width">
        <SectionHeading eyebrow="A LITTLE ABOUT ME" title="Curiosity, meet engineering." />
        <div className="about-grid">
          <Reveal className="about-lead">
            <span className="about-mark"><Orbit size={22} strokeWidth={1.5} /></span>
            <p>
              I&apos;m a final-year Electronics and Communication Engineering student at
              <span className="text-highlight"> NIT Silchar</span>, drawn to the craft of building
              useful, thoughtful software.
            </p>
          </Reveal>
          <Reveal className="about-detail" delay={0.12}>
            <p>
              My background in electronics shapes how I approach software: understand the system,
              get curious about the details, then make the pieces work together. That perspective
              has shaped my transition from electronics into software engineering.
            </p>
            <p>
              I&apos;m most interested in backend development, AI/ML, system design and problem
              solving. I enjoy taking an idea end to end and building applications designed to
              grow reliably.
            </p>
            <a href="#experience" className="text-link">A bit more about my journey <ArrowRight size={15} /></a>
          </Reveal>
        </div>
        <div className="about-principles">
          {[
            { icon: <Command size={17} />, label: 'Think in systems' },
            { icon: <Blocks size={17} />, label: 'Build end to end' },
            { icon: <Radio size={17} />, label: 'Stay curious' },
          ].map((item) => (
            <div className="principle" key={item.label}>
              <span>{item.icon}</span>{item.label}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function SkillsSection() {
  return (
    <section className="page-section skills-section" id="skills">
      <div className="content-width">
        <SectionHeading
          eyebrow="THE TOOLKIT"
          title="Tools for the work."
          note="A growing set of tools and concepts I use to turn ideas into working software."
        />
        <div className="skill-grid">
          {skillGroups.map((group, index) => (
            <Reveal className="skill-card" key={group.name} delay={index * 0.04}>
              <div className="skill-card-top">
                <span className="skill-icon">{group.icon}</span>
                <span className="skill-index">0{index + 1}</span>
              </div>
              <h3>{group.name}</h3>
              <div className="skill-list">
                {group.skills.map((skill) => <span className="skill-pill" key={skill}>{skill}</span>)}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjectArtwork({ variant }: { variant: Project['visual'] }) {
  if (variant === 'skywatch') {
    return (
      <div className="project-art project-art--skywatch" aria-hidden="true">
        <div className="sky-radar"><span /><span /><span /><i /></div>
        <div className="art-code art-code--top">VISION / TELEMETRY</div>
        <div className="art-code art-code--bottom">CORRELATE&nbsp; → &nbsp;ANALYZE&nbsp; → &nbsp;REPORT</div>
        <div className="sky-point sky-point--a" /><div className="sky-point sky-point--b" />
      </div>
    )
  }
  if (variant === 'fieldroom') {
    return (
      <div className="project-art project-art--fieldroom" aria-hidden="true">
        <div className="map-lines"><i /><i /><i /><i /><i /></div>
        <div className="map-route" />
        <div className="map-pin map-pin--one"><span /></div>
        <div className="map-pin map-pin--two"><span /></div>
        <div className="map-card"><span className="map-card-dot" /> INCIDENT ROOM <b>LIVE SYNC</b></div>
        <div className="art-code art-code--bottom">SHARED CONTEXT / REAL-TIME EVENTS</div>
      </div>
    )
  }
  if (variant === 'ecoair') {
    return (
      <div className="project-art project-art--ecoair" aria-hidden="true">
        <div className="art-code art-code--top">HISTORICAL INPUT / XGBOOST</div>
        <svg className="ecoair-chart" viewBox="0 0 360 150" fill="none">
          <path d="M10 112C45 105 53 89 83 92s38 24 65 8 32-48 61-38 37 37 63 13 34-32 78-49" />
          <path d="M10 127C49 118 56 103 83 107s39 24 65 8 32-48 61-38 37 37 63 13 34-32 78-49" />
          <path d="M10 138H350" />
        </svg>
        <div className="ecoair-label">PREDICTION&nbsp; → &nbsp;RECOMMENDATION</div>
      </div>
    )
  }
  if (variant === 'fraud') {
    return (
      <div className="project-art project-art--fraud" aria-hidden="true">
        <div className="chart-label">RISK SIGNAL / CLASSIFICATION</div>
        <div className="chart-bars">
          {[28, 43, 35, 57, 48, 69, 53, 78, 64, 88, 73, 94].map((height, index) => (
            <i key={index} style={{ height: `${height}%` }} />
          ))}
        </div>
        <div className="chart-baseline"><span>FEATURES</span><span>DECISION THRESHOLD</span></div>
      </div>
    )
  }
  return (
    <div className="project-art project-art--payment" aria-hidden="true">
      <div className="payment-node payment-node--start"><Layers3 size={19} /><span>REQUEST</span></div>
      <div className="payment-track"><i /><i /><i /></div>
      <div className="payment-node payment-node--end"><Check size={19} /><span>SETTLED</span></div>
      <div className="art-code art-code--bottom">IDEMPOTENCY / TRANSACTION STATE</div>
    </div>
  )
}

function ProjectCard({
  project,
  index,
  onOpen,
}: {
  project: Project
  index: number
  onOpen: (project: Project) => void
}) {
  return (
    <Reveal className="project-card" delay={index % 2 === 0 ? 0 : 0.08}>
      <ProjectArtwork variant={project.visual} />
      <div className="project-card-body">
        <div className="project-meta">
          <span className="project-category">{project.category}</span>
          <span className="project-number">0{index + 1} / {String(projects.length).padStart(2, '0')}</span>
        </div>
        <h3>{project.name}</h3>
        <p className="project-summary">{project.summary}</p>
        <div className="project-tech" aria-label="Technologies">
          {project.technologies.slice(0, 5).map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
          {project.technologies.length > 5 && <span>+{project.technologies.length - 5}</span>}
        </div>
        <div className="project-card-footer">
          <a href={project.github} target="_blank" rel="noreferrer" className="project-github">
            <ProfileSocialIcon name="github" /> GitHub <ExternalLink size={12} />
            <span className="sr-only">opens in a new tab</span>
          </a>
          {project.liveDemo && (
            <a href={project.liveDemo} target="_blank" rel="noreferrer" className="project-demo">
              Live demo <ExternalLink size={12} />
              <span className="sr-only">opens in a new tab</span>
            </a>
          )}
          <button type="button" className="details-button" onClick={() => onOpen(project)}>
            Details <ArrowUpRight size={15} />
          </button>
        </div>
      </div>
    </Reveal>
  )
}

function ProjectDialog({
  project,
  onClose,
}: {
  project: Project | null
  onClose: () => void
}) {
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!project) return
    closeRef.current?.focus()
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [project, onClose])

  useEffect(() => {
    document.body.classList.toggle('dialog-open', project !== null)
    return () => document.body.classList.remove('dialog-open')
  }, [project])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="dialog-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose()
          }}
        >
          <motion.section
            className="project-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="dialog-title"
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.99 }}
            transition={{ duration: 0.22 }}
          >
            <div className="dialog-header">
              <span className="eyebrow"><span /> PROJECT NOTES / {project.category.toUpperCase()}</span>
              <button ref={closeRef} type="button" className="icon-button" onClick={onClose} aria-label="Close project details">
                <X size={18} />
              </button>
            </div>
            <h2 id="dialog-title">{project.name}</h2>
            <p className="dialog-description">{project.description}</p>
            {project.note && <p className="project-integrity-note">{project.note}</p>}
            <div className="dialog-columns">
              <div>
                <h3>Engineering highlights</h3>
                <ul className="feature-list">
                  {project.features.map((feature) => (
                    <li key={feature}><span><Check size={13} /></span>{feature}</li>
                  ))}
                </ul>
              </div>
              <div className="dialog-tech-column">
                <h3>Built with</h3>
                <div className="dialog-tech">
                  {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
                </div>
                <div className="dialog-actions">
                  <a className="button button--primary dialog-link" href={project.github} target="_blank" rel="noreferrer">
                    GitHub <ArrowUpRight size={16} />
                    <span className="sr-only">opens in a new tab</span>
                  </a>
                  {project.liveDemo && (
                    <a className="button button--secondary dialog-link" href={project.liveDemo} target="_blank" rel="noreferrer">
                      Live demo <ExternalLink size={14} />
                      <span className="sr-only">opens in a new tab</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function ProjectsSection() {
  const [filter, setFilter] = useState<(typeof filters)[number]>('All')
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const filteredProjects = filter === 'All'
    ? projects
    : projects.filter((project) => project.category === filter)

  return (
    <section className="page-section projects-section" id="projects">
      <div className="content-width">
        <SectionHeading
          eyebrow="SELECTED WORK"
          title="Built to solve real problems."
          note="A few projects where AI, backend engineering and product thinking meet."
        />
        <div className="project-toolbar">
          <div className="filter-list" role="group" aria-label="Filter projects by category">
            {filters.map((item) => (
              <button
                type="button"
                key={item}
                className={filter === item ? 'filter-chip filter-chip--active' : 'filter-chip'}
                aria-pressed={filter === item}
                onClick={() => setFilter(item)}
              >
                {item}
              </button>
            ))}
          </div>
          <span className="project-count">{String(filteredProjects.length).padStart(2, '0')} PROJECTS</span>
        </div>
        <div className="project-grid">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.name}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.22 }}
              >
                <ProjectCard project={project} index={index} onOpen={setSelectedProject} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        <div className="projects-footnote">
          <span className="footnote-line" />
          <p>Thoughtful software starts with asking better questions.</p>
          <span className="footnote-line" />
        </div>
      </div>
      <ProjectDialog project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  )
}

function ExperienceSection() {
  return (
    <section className="page-section experience-section" id="experience">
      <div className="content-width">
        <SectionHeading
          eyebrow="WORK & COMMUNITY"
          title="Experience beyond the code."
          note="Technical work, collaborative leadership and sharing what I learn."
        />
        <div className="experience-list">
          {experience.map((item, index) => (
            <Reveal className="experience-row" key={item.organization} delay={index * 0.04}>
              <div className="experience-time">
                <span className="timeline-dot" />
                <span>{item.period}</span>
              </div>
              <div className="experience-content">
                <div className="experience-title-row">
                  <div>
                    <p className="experience-kind">{item.kind}</p>
                    <h3>{item.organization}</h3>
                  </div>
                  <span className="experience-role">{item.role}</span>
                </div>
                <p className="experience-description">{item.description}</p>
                {item.highlights && (
                  <div className="experience-highlights">
                    {item.highlights.map((highlight) => <span key={highlight}>{highlight}</span>)}
                  </div>
                )}
              </div>
              <ArrowUpRight className="experience-arrow" size={17} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function AchievementsSection() {
  return (
    <section className="page-section achievements-section" id="problem-solving" aria-labelledby="achievements-title">
      <div className="content-width">
        <div className="achievement-heading">
          <div>
            <p className="eyebrow"><span /> PROBLEM SOLVING &amp; ACHIEVEMENTS</p>
            <h2 id="achievements-title">Practice that compounds.</h2>
          </div>
          <a className="text-link" href={leetcodeUrl} target="_blank" rel="noreferrer">
            View my LeetCode profile <ArrowUpRight size={15} />
            <span className="sr-only">opens in a new tab</span>
          </a>
        </div>
        <div className="achievement-grid">
          {achievements.map((achievement, index) => (
            <Reveal className="achievement-card" key={achievement.title} delay={index * 0.06}>
              <span className="achievement-index">0{index + 1}</span>
              <span className="achievement-icon">{achievement.icon}</span>
              <h3>{achievement.title}</h3>
              <p>{achievement.description}</p>
              {index === 0 && (
                <a className="achievement-card-link" href={leetcodeUrl} target="_blank" rel="noreferrer" aria-label="Visit Kasish's LeetCode profile">
                  <ArrowUpRight size={16} />
                </a>
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function EducationSection() {
  return (
    <section className="page-section education-section" id="education">
      <div className="content-width">
        <SectionHeading eyebrow="THE FOUNDATION" title="Education." />
        <div className="education-layout">
          <Reveal className="education-main">
            <div className="education-icon"><GraduationCap size={23} strokeWidth={1.5} /></div>
            <div className="education-info">
              <p className="education-period">{education.period}</p>
              <h3>{education.institution}</h3>
              <p className="education-degree">{education.degree}</p>
              <p className="education-location">{education.location}</p>
            </div>
            <div className="education-score">
              <span>CGPA</span>
              <strong>{education.cgpa}</strong>
              <small>/ 10.00</small>
            </div>
          </Reveal>
          <div className="education-secondary">
            {education.prior.map((item, index) => (
              <Reveal className="education-score-card" key={item.level} delay={index * 0.08}>
                <span>{item.level}</span>
                <strong>{item.score}</strong>
                <span className="education-school">{item.school}</span>
                <small>{item.note}</small>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function ContactSection() {
  const [formStatus, setFormStatus] = useState<{ kind: 'success' | 'error'; message: string } | null>(null)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const name = String(formData.get('name') ?? '').trim()
    const email = String(formData.get('email') ?? '').trim()
    const message = String(formData.get('message') ?? '').trim()

    if (!contactEmail) {
      setFormStatus({
        kind: 'error',
        message: 'Email is not configured yet. Add VITE_CONTACT_EMAIL to .env.local and restart the app to enable the email handoff.',
      })
      return
    }

    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`)
    const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`)
    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`
    setFormStatus({ kind: 'success', message: 'Your email app should open with your message ready to send.' })
    event.currentTarget.reset()
  }

  return (
    <section className="page-section contact-section" id="contact">
      <div className="content-width">
        <div className="contact-shell">
          <Reveal className="contact-copy">
            <p className="eyebrow"><span /> YOUR NEXT IDEA STARTS HERE</p>
            <h2>Let&apos;s build something <em>meaningful.</em></h2>
            <p className="contact-intro">
              Have an interesting problem, internship opportunity or idea to explore? I&apos;d be glad
              to hear from you.
            </p>
            <div className="contact-links">
              <div className="contact-item">
                <span className="contact-icon"><Mail size={17} /></span>
                <span>
                  <small>EMAIL</small>
                  {contactEmail
                    ? <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
                    : <span className="contact-pending">Add your email in .env.local</span>}
                </span>
              </div>
              <a className="contact-item" href={githubUrl} target="_blank" rel="noreferrer">
                <span className="contact-icon"><ProfileSocialIcon name="github" /></span>
                <span><small>GITHUB</small><span>github.com/kasishsahu</span></span>
                <ArrowUpRight size={14} className="contact-external" />
              </a>
              {linkedInUrl && (
                <a className="contact-item" href={linkedInUrl} target="_blank" rel="noreferrer">
                  <span className="contact-icon"><ProfileSocialIcon name="linkedin" /></span>
                  <span><small>LINKEDIN</small><span>Connect with me</span></span>
                  <ArrowUpRight size={14} className="contact-external" />
                </a>
              )}
              <a className="contact-item" href={leetcodeUrl} target="_blank" rel="noreferrer">
                <span className="contact-icon contact-icon--leetcode">LC</span>
                <span><small>LEETCODE</small><span>leetcode.com/u/Kash__10</span></span>
                <ArrowUpRight size={14} className="contact-external" />
              </a>
            </div>
          </Reveal>
          <Reveal className="contact-form-wrap" delay={0.12}>
            <div className="form-heading">
              <span className="form-icon"><MessageSquareText size={17} /></span>
              <div><h3>Send a message</h3><p>All fields are required.</p></div>
            </div>
            <form className="contact-form" onSubmit={handleSubmit}>
              <label>
                <span>Your name</span>
                <input name="name" type="text" autoComplete="name" placeholder="How should I address you?" required maxLength={100} />
              </label>
              <label>
                <span>Your email</span>
                <input name="email" type="email" autoComplete="email" placeholder="you@company.com" required maxLength={254} />
              </label>
              <label>
                <span>Your message</span>
                <textarea name="message" rows={4} placeholder="Tell me a little about it..." required maxLength={3000} />
              </label>
              <button className="button button--primary form-submit" type="submit">
                Open email draft <Send size={15} />
              </button>
              <p className="form-configuration">
                {contactEmail
                  ? 'This opens your default email app. Your message is not stored on this site.'
                  : 'Setup needed: add VITE_CONTACT_EMAIL to .env.local. No data is sent until the email app opens.'}
              </p>
              {formStatus && (
                <p className={`form-status form-status--${formStatus.kind}`} role="status">
                  {formStatus.message}
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="content-width footer-inner">
        <BrandMark />
        <p>Designed with intent. Built with care.</p>
        <a href="#home" className="back-to-top">BACK TO TOP <ArrowUp size={13} /></a>
        <span className="footer-copyright">© {currentYear} KASISH SAHU</span>
      </div>
    </footer>
  )
}

function BackToTop() {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 560)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          className="back-to-top-float"
          href="#home"
          aria-label="Back to top"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 8 }}
        >
          <ArrowUp size={17} />
        </motion.a>
      )}
    </AnimatePresence>
  )
}

function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navigation />
      <main id="main-content">
        <Hero />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <AchievementsSection />
        <EducationSection />
        <ContactSection />
      </main>
      <Footer />
      <BackToTop />
    </>
  )
}

export default App
