import { useEffect, useState } from 'react'
import { ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, BriefcaseBusiness, Code2, ExternalLink, Menu, Phone, X } from 'lucide-react'
import { profile } from './data/profile'
import projects from './data/projects.json'
import './App.css'

const navItems = [
  ['Home', 'home'], ['About', 'about'], ['Skills', 'skills'],
  ['Selected work', 'projects'], ['Research', 'research'], ['Highlights', 'highlights'], ['Contact', 'contact'],
]

const skills = [
  ['Programming', 'Python', 'Java', 'C', 'C++', 'JavaScript'],
  ['AI / ML & data', 'Python data processing', 'Pandas', 'Machine learning concepts'],
  ['Cloud & systems', 'Cloud computing', 'Linux fundamentals', 'Application integration'],
  ['Application development', 'React.js', 'Node.js', 'Express.js', 'HTML', 'CSS', 'Tailwind CSS'],
  ['Databases', 'MongoDB', 'MySQL', 'SQL'],
  ['Computer science', 'Data structures & algorithms', 'OOP', 'DBMS', 'Operating systems', 'Computer networks'],
  ['Tools & application security', 'Git', 'GitHub', 'JWT authentication', 'Role-based access control'],
]

const certifications = [
  'MongoDB Certified Associate Developer · 2026',
  'NPTEL Entrepreneurship · Elite + Silver',
  'Dynamic Programming Camp · AlgoUniversity',
  'Python for Beginners · Simplilearn',
  'Git, GitHub & Machine Learning Concepts · Microsoft Learn',
]

function ProjectCard({ project, repository }) {
  const updatedLabel = repository?.updatedAt
    ? new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric' }).format(Date.parse(repository.updatedAt))
    : null

  return <article className="project-card">
    <div className="project-card-top"><span className="project-number mono">{project.number}</span><span className="project-category mono">{project.category}</span></div>
    <h3>{project.name}</h3>
    <p className="project-description">{project.description}</p>
    <div className="project-tech">{project.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div>
    <div className="project-card-bottom">
      <a className="project-link" href={`${profile.github}/${project.repository}`} target="_blank" rel="noopener noreferrer">Repository <ArrowUpRight size={14} aria-hidden="true"/></a>
      {project.demo && <a className="project-link project-demo" href={project.demo} target="_blank" rel="noopener noreferrer">Live demo <ExternalLink size={13} aria-hidden="true"/></a>}
      <span className="project-updated">{repository?.stars > 0 ? `★ ${repository.stars}` : ''}{repository?.stars > 0 && updatedLabel ? ' · ' : ''}{updatedLabel || ''}</span>
    </div>
  </article>
}

function App() {
  const [repositoryData, setRepositoryData] = useState({})
  const [active, setActive] = useState('home')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}data/generated-projects.json`)
      .then((response) => { if (!response.ok) throw new Error('Selected-project metadata unavailable'); return response.json() })
      .then((data) => setRepositoryData(Object.fromEntries((data.repositories || []).map((repository) => [repository.name, repository]))))
      .catch(() => setRepositoryData({}))

    const sections = [...document.querySelectorAll('main section[id]')]
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) setActive(entry.target.id) })
    }, { rootMargin: '-28% 0px -62% 0px' })
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return <>
    <header className="site-header">
      <a className="wordmark" href="#home" aria-label="Vighnesh, home"><span className="monogram">SV<span>.</span></span><span className="wordmark-name">Vighnesh<small>AI / ML · CLOUD · SOFTWARE</small></span></a>
      <nav className={menuOpen ? 'navigation is-open' : 'navigation'} aria-label="Main navigation">
        {navItems.map(([label, id]) => <a key={id} className={active === id ? 'active' : ''} href={`#${id}`} onClick={closeMenu}>{label}</a>)}
        <a className="nav-contact" href={`mailto:${profile.email}`} onClick={closeMenu}>Let’s talk <ArrowUpRight size={14} aria-hidden="true"/></a>
      </nav>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen}>{menuOpen ? <X/> : <Menu/>}</button>
    </header>

    <main>
      <section className="hero section-shell" id="home">
        <div className="hero-meta"><span className="eyebrow"><i/> COMPUTER SCIENCE UNDERGRADUATE</span><span className="mono muted">SRM UNIVERSITY AP&nbsp; / &nbsp;INDIA</span></div>
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="hero-kicker">AI / ML ENTHUSIAST&nbsp; · &nbsp;CLOUD COMPUTING</p>
            <h1>Building towards<br/><em>intelligence.</em></h1>
            <p className="hero-name">{profile.name}</p>
            <p className="hero-description">A Computer Science undergraduate interested in AI/ML and intelligent systems, with Cloud Computing as my academic specialization.</p>
            <div className="hero-actions"><a className="button button-olive" href="#projects">Explore selected work <ArrowDownRight size={16} aria-hidden="true"/></a><a className="button button-outline" href="#contact">Get in touch <ArrowRight size={16} aria-hidden="true"/></a></div>
            <div className="social-links"><a href={profile.github} target="_blank" rel="noopener noreferrer"><Code2 size={15} aria-hidden="true"/> GitHub <ArrowUpRight size={12} aria-hidden="true"/></a><a href={profile.linkedin} target="_blank" rel="noopener noreferrer"><BriefcaseBusiness size={15} aria-hidden="true"/> LinkedIn <ArrowUpRight size={12} aria-hidden="true"/></a><a href={`${import.meta.env.BASE_URL}resume.pdf`} download><ArrowDown size={14} aria-hidden="true"/> Resume</a></div>
          </div>
          <div className="hero-aside">
            <div className="hero-monogram-board">
              <div className="board-top"><span>FIELD NOTES&nbsp; / &nbsp;01—03</span><span>SVV · 2028</span></div>
              <div className="monogram-composition"><span className="monogram-giant">SV<span>.</span></span><span className="orbit orbit-outer"/><span className="orbit orbit-inner"/><i className="orbit-point point-one"/><i className="orbit-point point-two"/><i className="orbit-point point-three"/><span className="orbit-tag tag-ml">INTELLIGENCE</span><span className="orbit-tag tag-cloud">CLOUD</span><span className="orbit-tag tag-systems">SYSTEMS</span></div>
              <div className="board-bottom"><span>LEARNING BY BUILDING</span><span>THINKING IN SYSTEMS</span></div>
            </div>
            <div className="hero-academics"><div><span className="mono">CURRENT STUDY</span><strong>B.Tech Computer Science</strong><span>Cloud Computing · {profile.university}</span></div><div className="hero-cgpa"><strong>9.38</strong><span>CGPA / 10</span></div></div>
          </div>
        </div>
        <a className="scroll-cue mono" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={14} aria-hidden="true"/></a>
      </section>

      <section className="about section-shell section-pad" id="about">
        <div className="section-heading"><span className="section-no">01 / ABOUT</span><h2>Curiosity with<br/><em>a systems view.</em></h2></div>
        <div className="about-grid"><div className="about-copy"><p className="lead">I’m a Computer Science undergraduate at SRM University AP, specializing in Cloud Computing.</p><p>I’m interested in Artificial Intelligence and Machine Learning, and in making intelligent systems useful: grounding them in information, integrating them into applications and understanding the infrastructure underneath.</p><p>I learn by building and investigating how systems work, from software architecture to security research.</p><div className="principle"><span className="mono">A WORKING PRINCIPLE</span><p>Start with the problem.<br/>Understand the system.<br/>Make something useful.</p></div></div>
          <div className="academic-card"><div className="card-label mono">ACADEMIC RECORD <span>2024 — 2028</span></div><div className="academic-school">{profile.university}</div><div className="academic-degree">{profile.degree}<br/><span>Specialization in {profile.specialization}</span></div><div className="academic-stats"><div><strong>9.38</strong><small>CGPA / 10</small></div><div><strong>’28</strong><small>EXPECTED GRADUATION</small></div></div><div className="academic-mark">SRM <span>AP</span></div></div>
        </div>
      </section>

      <section className="skills-section section-shell section-pad" id="skills">
        <div className="section-heading"><span className="section-no">02 / TECHNICAL SKILLS</span><h2>Tools for<br/><em>learning by doing.</em></h2><p className="heading-aside">A foundation I keep building through<br/>coursework and independent projects.</p></div>
        <div className="skills-grid">{skills.map(([title, ...items]) => <div className="skill-group" key={title}><h3>{title}</h3><div className="skill-items">{items.map((skill) => <span key={skill}>{skill}</span>)}</div></div>)}</div>
      </section>

      <section className="projects section-shell section-pad" id="projects">
        <div className="section-heading"><span className="section-no">03 / SELECTED WORK</span><h2>Projects with<br/><em>something to learn.</em></h2><p className="heading-aside">A selection of projects, experiments and research<br/>exploring different areas of technology.</p></div>
        <div className="project-grid">{projects.map((project) => <ProjectCard key={project.repository} project={project} repository={repositoryData[project.repository]}/>)}</div>
      </section>

      <section className="research section-pad" id="research"><div className="section-shell"><div className="section-heading"><span className="section-no">04 / RESEARCH &amp; EXPERIENCE</span><h2>Learning through<br/><em>investigation.</em></h2></div>
        <div className="timeline"><article className="timeline-item"><div className="timeline-date mono">ACADEMIC RESEARCH</div><div className="timeline-marker"/><div className="timeline-content"><span className="timeline-kind">CYBERSECURITY · ENTERPRISE NETWORKS</span><h3>Detection and Mitigation of Advanced Persistent Threats</h3><p>Exploring behavioral analysis and threat-detection frameworks, including APTHunter, provenance-based detection, endpoint telemetry and attack investigation.</p><div className="research-tags">{['APTHunter', 'Provenance', 'Endpoint telemetry', 'Threat investigation'].map((tag) => <span key={tag}>{tag}</span>)}</div></div></article><article className="timeline-item"><div className="timeline-date mono">HACKATHON</div><div className="timeline-marker"/><div className="timeline-content"><span className="timeline-kind">IEEE GENESIS · TEAM PROJECT</span><h3>Autonomous Performance Evaluator</h3><p>Collaborated on a platform concept that translates natural-language goals into executable performance experiments.</p></div></article><article className="timeline-item"><div className="timeline-date mono">LEADERSHIP</div><div className="timeline-marker"/><div className="timeline-content"><span className="timeline-kind">STUDENT TRIBE · SRM UNIVERSITY AP</span><h3>Campus Ambassador</h3><p>Promoted student initiatives and supported outreach and engagement activities.</p></div></article><article className="timeline-item"><div className="timeline-date mono">GLOBAL EXPOSURE</div><div className="timeline-marker"/><div className="timeline-content"><span className="timeline-kind">UREKA GLOBAL INNOVATION HUB</span><h3>Selected for Global Immersion Program — Dubai</h3><p>An international program exploring innovation, sustainability and technology ecosystems.</p></div></article></div>
      </div></section>

      <section className="highlights section-shell section-pad" id="highlights"><div className="section-heading"><span className="section-no">05 / MILESTONES &amp; CERTIFICATIONS</span><h2>Steady progress.<br/><em>Room to grow.</em></h2></div><div className="highlights-grid"><div className="milestones-panel"><span className="mono panel-kicker">ACADEMIC &amp; TECHNICAL MILESTONES</span><div className="milestone-row"><strong>9.38<span> / 10</span></strong><div><b>Current CGPA</b><small>B.Tech CSE · Cloud Computing</small></div><span className="milestone-count">01</span></div><div className="milestone-row"><strong>134<span>+</span></strong><div><b>LeetCode problems solved</b><small>Problem-solving practice</small></div><span className="milestone-count">02</span></div><div className="milestone-row"><strong>Dubai</strong><div><b>Global Immersion Program</b><small>Selected · Ureka Global Innovation Hub</small></div><span className="milestone-count">03</span></div><div className="milestones-foot"><span>SRM UNIVERSITY AP</span><span>EXPECTED GRADUATION 2028</span></div></div>
          <div className="certifications-panel"><div className="certifications-head"><span className="mono panel-kicker">CERTIFICATIONS</span><span className="cert-count">05</span></div>{certifications.map((certification, index) => <div className="cert-row" key={certification}><span className="mono">0{index + 1}</span><p>{certification}</p></div>)}</div>
        </div></section>

      <section className="contact section-shell" id="contact"><div className="contact-top"><span className="section-no">06 / CONTACT</span><span className="available"><i/> OPEN TO GOOD CONVERSATIONS</span></div><h2>Curious about<br/>a project? <em>Say hello.</em></h2><p className="contact-intro">Interested in AI/ML, cloud systems, security research or building something useful together? I’d be glad to hear from you.</p><a className="contact-email" href={`mailto:${profile.email}`}>{profile.email}<ArrowUpRight size={20} aria-hidden="true"/></a><div className="contact-bottom"><div className="contact-methods"><a href={profile.github} target="_blank" rel="noopener noreferrer"><Code2 size={14} aria-hidden="true"/> GitHub <ArrowUpRight size={11} aria-hidden="true"/></a><a href={profile.linkedin} target="_blank" rel="noopener noreferrer"><BriefcaseBusiness size={14} aria-hidden="true"/> LinkedIn <ArrowUpRight size={11} aria-hidden="true"/></a><a href={profile.leetcode} target="_blank" rel="noopener noreferrer"><Code2 size={14} aria-hidden="true"/> LeetCode <ArrowUpRight size={11} aria-hidden="true"/></a><a href={`tel:${profile.phone.replaceAll(' ', '')}`}><Phone size={14} aria-hidden="true"/> {profile.phone}</a></div><span className="mono">{profile.university.toUpperCase()} · INDIA</span></div></section>
    </main>

    <footer className="site-footer section-shell"><a className="footer-brand" href="#home" aria-label="Back to home">SV<span>.</span></a><span>Built around questions worth exploring.</span><a className="back-top mono" href="#home">BACK TO TOP ↑</a><span className="mono">© 2026 VIGHNESH</span></footer>
  </>
}

export default App
