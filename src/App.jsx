import { useEffect, useState } from 'react'
import { MotionConfig, motion } from 'motion/react'
import {
  ArrowDown, ArrowRight, ArrowUpRight, BrainCircuit, BriefcaseBusiness,
  Code2, ExternalLink, Github, GraduationCap, Layers3, Linkedin, Mail,
  Menu, Sparkles, X
} from 'lucide-react'

const navigation = [
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Experience', id: 'experience' },
  { label: 'Projects', id: 'projects' },
  { label: 'Education', id: 'education' },
  { label: 'Contact', id: 'contact' },
]

const projects = [
  {
    name: 'Sarthi',
    category: 'AI-Powered Career Guidance Platform',
    description: 'A full-stack progressive web application that helps students explore career paths through assessments, college and scholarship discovery, internship listings and a Gemini-powered AI career mentor.',
    technologies: ['React', 'TypeScript', 'Node.js', 'MongoDB', 'Gemini AI'],
    github: 'https://github.com/saksheegupta11/Sarthi-App',
    icon: BrainCircuit,
  },
  {
    name: 'Suggestify',
    category: 'Campus Feedback System',
    description: 'A campus feedback platform with role-based access for students, faculty and administrators, AI-generated action plans and intelligent feedback handling.',
    technologies: ['React', 'TypeScript', 'Express.js'],
    github: 'https://github.com/saksheegupta11/Suggestify',
    icon: Sparkles,
  },
  {
    name: 'ResQPet',
    category: 'Animal Rescue Coordination Platform',
    description: 'A MERN-based platform for reporting injured or stray animals and coordinating rescue requests with NGOs through dashboards, protected routes and email updates.',
    technologies: ['React', 'Node.js', 'Express.js', 'MongoDB'],
    github: 'https://github.com/saksheegupta11/ResQPet',
    icon: Layers3,
  },
]

const skills = [
  { title: 'Programming', items: ['C', 'C++', 'Python', 'JavaScript'], icon: Code2 },
  { title: 'Web Development', items: ['HTML', 'CSS', 'React.js', 'Node.js', 'Express.js', 'MongoDB'], icon: Layers3 },
  { title: 'AI & Data', items: ['Machine Learning Fundamentals', 'NLP Fundamentals', 'AI Concepts'], icon: BrainCircuit },
  { title: 'Tools', items: ['GitHub', 'VS Code'], icon: Sparkles },
]

const internships = [
  {
    company: 'Ypsilon IT Solutions Pvt. Ltd.',
    role: 'MERN Stack Development Intern',
    dates: '12 May 2025 – 25 June 2025',
    description: 'Successfully completed an internship program and worked on an assigned client project using the MERN Stack.',
    tags: ['MERN Stack', 'Client Project'],
  },
  {
    company: 'Umbrella Protection Systems Pvt. Ltd.',
    role: 'Full Stack Developer Intern',
    dates: '18 June 2026 – 17 September 2026',
    description: 'Worked on the Trade Bot project as part of a Full Stack Developer internship.',
    tags: ['Full Stack Development', 'Trade Bot'],
  },
]

const sectionVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

function Reveal({ children, className = '', delay = 0 }) {
  return (
    <motion.div
      className={className}
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  )
}

function SectionHeading({ index, label, children }) {
  return (
    <div className="section-heading">
      <span className="section-index">{index} / {label}</span>
      <h2>{children}</h2>
    </div>
  )
}

function SocialLink({ href, label, children }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" aria-label={label}>
      {children}
    </a>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const sections = document.querySelectorAll('main section[id]')
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setActiveSection(entry.target.id)
        })
      },
      { rootMargin: '-35% 0px -55% 0px' },
    )

    sections.forEach(section => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <MotionConfig reducedMotion="user">
      <div className="site-shell">
        <div className="ambient ambient-one" aria-hidden="true" />
        <div className="ambient ambient-two" aria-hidden="true" />

        <header className="header">
          <a className="brand" href="#home" onClick={closeMenu} aria-label="Sakshee Gupta, home">
            <span className="brand-mark">S</span>
            <span>Sakshee Gupta<span className="brand-dot">.</span></span>
          </a>
          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(open => !open)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
          <nav id="primary-navigation" className={`nav${menuOpen ? ' nav-open' : ''}`} aria-label="Main navigation">
            {navigation.map(({ label, id }) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={closeMenu}
                aria-current={activeSection === id ? 'location' : undefined}
              >
                {label}
              </a>
            ))}
            <a className="nav-cta" href="#contact" onClick={closeMenu}>
              Contact me <ArrowUpRight size={15} />
            </a>
          </nav>
        </header>

        <main>
          <section className="hero section" id="home">
            <motion.div
              className="hero-copy"
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.12, delayChildren: 0.08 } },
              }}
            >
              <motion.div className="eyebrow" variants={sectionVariants}>
                <span className="status-dot" /> OPEN TO OPPORTUNITIES
              </motion.div>
              <motion.h1 variants={sectionVariants}>Hi, I&apos;m <span>Sakshee Gupta</span></motion.h1>
              <motion.h2 variants={sectionVariants}>Computer Science Engineer <span className="accent">|</span> Aspiring AI &amp; Software Developer</motion.h2>
              <motion.p className="hero-description" variants={sectionVariants}>
                I&apos;m interested in building thoughtful software, full-stack experiences and AI/ML applications that help solve real-world problems.
              </motion.p>
              <motion.div className="hero-actions" variants={sectionVariants}>
                <motion.a className="button button-primary" href="#projects" whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }}>
                  View My Projects <ArrowRight size={17} />
                </motion.a>
                <motion.a className="button button-ghost" href="#contact" whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }}>
                  Contact Me <Mail size={16} />
                </motion.a>
              </motion.div>
              <motion.div className="social-links" variants={sectionVariants}>
                <SocialLink href="https://github.com/saksheegupta11" label="GitHub profile"><Github size={19} /></SocialLink>
                <SocialLink href="https://www.linkedin.com/in/sakshee-gupta-5b1568302" label="LinkedIn profile"><Linkedin size={19} /></SocialLink>
                <span className="social-divider" />
                <span className="location">Indore, India</span>
              </motion.div>
            </motion.div>

            <div className="hero-visual" aria-label="Developer-themed profile card for Sakshee Gupta">
              <motion.div className="orbit orbit-a" aria-hidden="true" animate={{ rotate: 360 }} transition={{ duration: 50, repeat: Infinity, ease: 'linear' }} />
              <motion.div className="orbit orbit-b" aria-hidden="true" animate={{ rotate: -360 }} transition={{ duration: 65, repeat: Infinity, ease: 'linear' }} />
              <motion.div className="profile-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.35 }}>
                <div className="profile-top"><span>DEVELOPER / 001</span><span className="profile-live">● AVAILABLE</span></div>
                <div className="developer-art" aria-hidden="true">
                  <span className="tech-node tech-python">Py</span>
                  <span className="tech-node tech-react">R</span>
                  <span className="tech-node tech-nodejs">JS</span>
                  <span className="tech-node tech-database">DB</span>
                  <span className="art-spark art-spark-one" />
                  <span className="art-spark art-spark-two" />
                  <div className="tech-platform" />
                  <div className="art-laptop">
                    <div className="laptop-screen"><Code2 size={34} /><span>BUILD / CREATE</span></div>
                    <div className="laptop-base"><span /></div>
                  </div>
                </div>
                <p className="profile-name">Sakshee Gupta</p>
                <p className="profile-role">CSE · Artificial Intelligence &amp; Machine Learning</p>
                <div className="profile-tags"><span>Software</span><span>Full Stack</span><span>AI &amp; ML</span></div>
                <div className="profile-bottom"><span>INDORE, INDIA</span><span>B.TECH · 2023–2027</span></div>
              </motion.div>
              <motion.div className="float-chip chip-code" aria-hidden="true" animate={{ y: [0, -8, 0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}>
                <Code2 size={16} /> Build
              </motion.div>
              <motion.div className="float-chip chip-ai" aria-hidden="true" animate={{ y: [0, 7, 0] }} transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}>
                <BrainCircuit size={16} /> Explore AI
              </motion.div>
            </div>
            <a className="scroll-hint" href="#about"><ArrowDown size={14} /> SCROLL TO EXPLORE</a>
          </section>

          <section className="section content-section" id="about">
            <Reveal>
              <SectionHeading index="01" label="ABOUT">Curious by nature. <span>Driven by technology.</span></SectionHeading>
              <div className="about-grid">
                <p className="large-copy">Turning ideas into useful, <span>human-centered software.</span></p>
                <div className="about-body">
                  <p>I&apos;m pursuing a B.Tech in Computer Science and Engineering with a specialization in Artificial Intelligence and Machine Learning at IPS Academy, Indore.</p>
                  <p>I&apos;m especially interested in full-stack and frontend development, artificial intelligence, machine learning and natural language processing. I enjoy learning by building practical projects and collaborating on meaningful problems.</p>
                  <div className="about-facts">
                    <div><strong>9.12/10</strong><span>CGPA through 6th semester</span></div>
                    <div><strong>AI &amp; ML</strong><span>Area of specialization</span></div>
                  </div>
                </div>
              </div>
            </Reveal>
          </section>

          <section className="section content-section" id="skills">
            <Reveal>
              <SectionHeading index="02" label="TOOLKIT">Skills &amp; <span>Technologies.</span></SectionHeading>
              <div className="skills-grid">
                {skills.map(({ title, items, icon: Icon }, index) => (
                  <motion.article
                    className="skill-card"
                    key={title}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    variants={sectionVariants}
                    transition={{ delay: index * 0.08, duration: 0.5 }}
                    whileHover={{ y: -5, borderColor: 'rgba(167, 139, 250, 0.4)' }}
                  >
                    <div className="skill-icon"><Icon size={21} /></div>
                    <h3>{title}</h3>
                    <div className="tag-list">{items.map(item => <span key={item}>{item}</span>)}</div>
                  </motion.article>
                ))}
              </div>
            </Reveal>
          </section>

          <section className="section content-section" id="experience">
            <Reveal>
              <SectionHeading index="03" label="EXPERIENCE">Experience that <span>shapes me.</span></SectionHeading>
              <div className="timeline-list">
                {internships.map(internship => (
                  <article className="timeline-card" key={internship.company}>
                    <div className="timeline-marker"><BriefcaseBusiness size={19} /></div>
                    <div className="timeline-content">
                      <div className="timeline-meta"><span>{internship.dates}</span><span className="timeline-type">INTERNSHIP</span></div>
                      <h3>{internship.role}</h3>
                      <p className="company">{internship.company}</p>
                      <p>{internship.description}</p>
                      <div className="tag-list">{internship.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
                    </div>
                  </article>
                ))}
              </div>
            </Reveal>
          </section>

          <section className="section content-section" id="projects">
            <Reveal>
              <SectionHeading index="04" label="SELECTED WORK">Projects with <span>purpose.</span></SectionHeading>
              <div className="projects-grid">
                {projects.map((project, index) => {
                  const Icon = project.icon
                  return (
                    <motion.article
                      className="project-card"
                      key={project.name}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true, amount: 0.15 }}
                      variants={sectionVariants}
                      transition={{ delay: index * 0.1, duration: 0.55 }}
                      whileHover={{ y: -5 }}
                    >
                      <div className="project-topline"><span>0{index + 1} / PROJECT</span><span>SELECTED WORK</span></div>
                      <div className={`project-art project-art-${index + 1}`} aria-hidden="true">
                        <div className="project-art-icon"><Icon /></div><span className="art-orbit" />
                      </div>
                      <div className="project-info">
                        <p className="project-type">{project.category}</p>
                        <h3>{project.name}</h3>
                        <p>{project.description}</p>
                        <div className="tag-list">{project.technologies.map(tag => <span key={tag}>{tag}</span>)}</div>
                        <div className="project-links">
                          <a className="project-link-note" href={project.github} target="_blank" rel="noreferrer">
                            View on GitHub <Github size={14} /><ExternalLink size={13} />
                          </a>
                        </div>
                      </div>
                    </motion.article>
                  )
                })}
              </div>
            </Reveal>
          </section>

          <section className="section content-section" id="education">
            <Reveal>
              <SectionHeading index="05" label="EDUCATION">Building a strong <span>foundation.</span></SectionHeading>
              <article className="education-card">
                <div className="education-icon"><GraduationCap size={24} /></div>
                <div>
                  <span className="education-date">BACHELOR&apos;S DEGREE · 2023–2027</span>
                  <h3>B.Tech — Computer Science &amp; Engineering (AI &amp; ML)</h3>
                  <p>IPS Academy, Institute of Engineering and Science, Indore</p>
                  <p>University: RGPV</p>
                  <p className="education-score">CGPA 9.12/10 <span>·</span> 91.17% through 6th semester</p>
                </div>
              </article>
              <aside className="achievement-card">
                <Sparkles size={20} />
                <div><span className="section-index">ACADEMIC ACHIEVEMENT</span><p><strong>Academic Topper — I Position</strong><br />Session 2025–2026 · IPS Academy</p></div>
              </aside>
              <div className="cert-placeholder">
                <div className="cert-placeholder-icon"><GraduationCap size={18} /></div>
                <p><strong>Certifications &amp; training</strong><br />Verified certificate details can be added here when names, issuers and dates are available.</p>
              </div>
            </Reveal>
          </section>

          <section className="section contact-section" id="contact">
            <Reveal>
              <span className="section-index">06 / CONTACT</span>
              <p className="contact-kicker">HAVE A ROLE, PROJECT OR IDEA?</p>
              <h2>Let&apos;s <span>Connect.</span></h2>
              <p className="contact-copy">I&apos;m open to opportunities where I can learn, contribute and grow. Feel free to connect with me.</p>
              <motion.a className="button button-primary" href="https://www.linkedin.com/in/sakshee-gupta-5b1568302" target="_blank" rel="noreferrer" whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }}>
                Connect on LinkedIn <ArrowUpRight size={17} />
              </motion.a>
              <div className="contact-socials">
                <SocialLink href="https://www.linkedin.com/in/sakshee-gupta-5b1568302" label="LinkedIn profile"><Linkedin /> LinkedIn</SocialLink>
                <SocialLink href="https://github.com/saksheegupta11" label="GitHub profile"><Github /> GitHub</SocialLink>
              </div>
            </Reveal>
          </section>
        </main>

        <motion.footer
          className="footer"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={sectionVariants}
        >
          <div className="footer-main">
            <div className="footer-identity">
              <a className="brand" href="#home"><span className="brand-mark">S</span><span>Sakshee Gupta<span className="brand-dot"></span></span></a>
              <p>Building meaningful experiences through code and creativity.</p>
            </div>
            <nav className="footer-nav" aria-label="Footer navigation">
              {[{ label: 'Home', id: 'home' }, ...navigation].map(({ label, id }) => <a key={id} href={`#${id}`}>{label}</a>)}
            </nav>
            <div className="footer-socials">
              <SocialLink href="https://github.com/saksheegupta11" label="GitHub profile"><Github /></SocialLink>
              <SocialLink href="https://www.linkedin.com/in/sakshee-gupta-5b1568302" label="LinkedIn profile"><Linkedin /></SocialLink>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} Sakshee Gupta. All rights reserved.</span>
            <a href="#home" className="back-top">BACK TO TOP <ArrowUpRight size={13} /></a>
          </div>
        </motion.footer>
      </div>
    </MotionConfig>
  )
}

export default App
