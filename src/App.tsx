import { useEffect, useRef, useState } from 'react'
import { BrowserRouter, useLocation } from 'react-router-dom'
import duke from '@/assets/duke_1.jpeg'
import graduation from '@/assets/duke_graduation.jpeg'
import japan1 from '@/assets/japan_1.jpeg'
import japan2 from '@/assets/japan_2.jpeg'
import ContactForm from '@/components/ContactForm'

const roles = [
  { company: 'Meta', mark: '∞', color: '#659bff', role: 'Senior Software Engineer', period: '2025 — Present', description: 'Building infrastructure in the Capacity organization, with a focus on regionalization and scalable systems.', tech: 'Infrastructure / Distributed systems / Python / C++' },
  { company: 'TikTok', mark: '♪', color: '#f4f4f5', role: 'Software Engineer · Effects', period: '2024 — 2025', description: 'Built creative tools and owned the AI Generated Effects feature on Effect House.', tech: 'Go / TypeScript / Infrastructure' },
  { company: 'Sparrow Labs', mark: 'S', color: '#c9b7ff', role: 'Software Engineer', period: '2022 — 2024', description: 'Developed full-stack applications and AWS infrastructure for enterprise clients. Previously interned here from 2020 to 2022.', tech: 'React / Node.js / AWS / DynamoDB' },
  { company: 'Capital One', mark: 'C', color: '#ff8f91', role: 'Software Engineering Intern', period: 'Summer 2021', description: 'Built internal developer tools and worked on cloud migration projects.', tech: 'Java / AWS' }
]
const photos = [{ src: duke, label: 'Duke University' }, { src: graduation, label: 'Graduation · 2022' }, { src: japan1, label: 'Japan' }, { src: japan2, label: 'Japan' }]
const sections = [{id:'home',label:'Home'},{id:'career',label:'Experience'},{id:'projects',label:'Projects'},{id:'about',label:'About'},{id:'contact',label:'Contact'}]

function Portfolio() {
  const location = useLocation()
  const [active, setActive] = useState('home')
  const [role, setRole] = useState(0)
  const [photo, setPhoto] = useState(0)
  const hero = useRef<HTMLElement>(null)
  useEffect(() => {
    const id = window.location.hash.slice(1) || (location.pathname === '/career' ? 'career' : location.pathname === '/projects' ? 'projects' : 'home')
    document.getElementById(id)?.scrollIntoView({ behavior: 'auto' })
  }, [location.pathname, location.hash])
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => { if(e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target) } })
    }, { threshold: 0.12 })
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    const navObserver = new IntersectionObserver(entries => {
      entries.forEach(e => { if(e.isIntersecting) setActive(e.target.id) })
    }, { rootMargin: '-15% 0px -55% 0px' })
    sections.forEach(s => { const el = document.getElementById(s.id); if(el) navObserver.observe(el) })
    return () => { observer.disconnect(); navObserver.disconnect() }
  }, [])
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <header className="site-header"><nav className="nav-shell" aria-label="Main navigation">
      <a href="#home" className="wordmark" aria-label="Lorne Zhang home">LZ<span>.</span></a>
      <div className="nav-links">{sections.map(s => <a key={s.id} href={'#'+s.id} aria-current={active === s.id ? 'location' : undefined}>{s.label}</a>)}</div>
      <a className="nav-contact" href="#contact">Get in touch <span>↗</span></a>
    </nav></header>
    <main id="main">
      <section id="home" ref={hero} className="hero shell" onPointerMove={e => { if(e.pointerType !== 'mouse') return; const b=e.currentTarget.getBoundingClientRect(); hero.current?.style.setProperty('--mx',((e.clientX-b.left)/b.width*100)+'%'); hero.current?.style.setProperty('--my',((e.clientY-b.top)/b.height*100)+'%') }}>
        <div className="hero-copy"><p className="eyebrow"><i className="signal"/> SOFTWARE ENGINEER / BAY AREA</p>
          <h1>Lorne Zhang<span>.</span><br/><em>Engineer.<br/>Builder.<br/>Product creator.</em></h1>
          <p className="intro">Senior Software Engineer at Meta. I build infrastructure and scalable systems, and create products around problems I care about.</p>
          <div className="actions"><a className="button primary" href="#projects">Explore my work <span>↗</span></a><a className="button secondary" href="#about">About me <span>↓</span></a></div>
        </div>
        <div className="hero-visual">
          <div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="orbit orbit-three"/>
          <div className="portrait-frame"><img src={duke} alt="Lorne Zhang at Duke University" fetchPriority="high"/><div className="portrait-shade"/></div>
          <div className="visual-label"><span>01 / PERSONAL INDEX</span><span>SF BAY AREA</span></div>
          <div className="floating-chip"><i className="signal"/> Currently building</div>
        </div>
        <aside className="hero-stats"><div><strong>{Math.max(0,Math.floor((Date.now()-new Date('2022-06-01').getTime())/31557600000))}+</strong><span>Years in industry</span></div><div><strong>02</strong><span>Products online</span></div><div><strong>Meta</strong><span>Senior engineer</span></div></aside>
      </section>
      <section id="career" className="band"><div className="shell section-layout reveal"><div className="section-intro"><p className="eyebrow">01 / EXPERIENCE</p><h2>Building<br/>at scale.</h2><p>From consumer products to infrastructure.</p></div><div className="career-content"><div className="career-grid" role="group" aria-label="Explore career experience">{roles.map((r,i)=><button key={r.company} type="button" className={'career-card '+(role===i?'selected':'')} aria-pressed={role===i} onClick={()=>setRole(i)}><span className="company-mark" style={{color:r.color}}>{r.mark}</span><span><strong>{r.company}</strong><small>{r.role}</small><small>{r.period}</small></span></button>)}</div><div key={role} className="role-detail" aria-live="polite"><p>{roles[role].description}</p><small>{roles[role].tech}</small></div></div></div></section>
      <section id="projects" className="band"><div className="shell section-layout reveal"><div className="section-intro"><p className="eyebrow">02 / SELECTED WORK</p><h2>Built and<br/>shipped.</h2><p>Independent products, real domains.</p></div><div className="project-grid">
        <a id="networth-tracker" className="project finance" href="https://www.networthing.app" target="_blank" rel="noopener noreferrer"><div className="project-copy"><p className="eyebrow">01 / FINTECH</p><h3>Networthing</h3><p>Personal wealth tracking, asset management and historical financial insight.</p><span className="project-domain">networthing.app ↗</span><div className="tags"><span>Next.js</span><span>AWS</span><span>DynamoDB</span></div></div><div className="project-art chart-art" aria-hidden="true"><svg viewBox="0 0 300 180"><defs><linearGradient id="area" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#69e5bc" stopOpacity=".35"/><stop offset="1" stopColor="#69e5bc" stopOpacity="0"/></linearGradient></defs><path d="M0 45H300 M0 90H300 M0 135H300 M0 180H300" stroke="currentColor" opacity=".14"/><path d="M0 155L25 144L48 149L73 112L96 122L128 80L149 93L180 62L205 78L238 34L265 44L300 12V180H0Z" fill="url(#area)"/><path className="chart-line" d="M0 155L25 144L48 149L73 112L96 122L128 80L149 93L180 62L205 78L238 34L265 44L300 12" fill="none" stroke="#78f1c7" strokeWidth="3" pathLength="1"/></svg><span>WEALTH / OVER TIME</span></div></a>
        <a className="project beauty" href="https://www.thingsiputonmyface.com" target="_blank" rel="noopener noreferrer"><div className="project-copy"><p className="eyebrow">02 / CONSUMER</p><h3>Things I Put<br/>on My Face</h3><p>A digital vanity to discover, organize and share beauty products.</p><span className="project-domain">thingsiputonmyface.com ↗</span><div className="tags"><span>Next.js</span><span>React</span><span>Convex</span></div></div><div className="project-art vanity-art" aria-hidden="true"><div className="vanity-mirror"/><div className="vanity-shelf"><i/><i/><i/><i/></div><div className="vanity-shelf second"><i/><i/><i/></div><span>YOUR PERSONAL VANITY</span></div></a>
      </div></div></section>
      <section id="about" className="band"><div className="shell section-layout reveal"><div className="section-intro"><p className="eyebrow">03 / BEYOND WORK</p><h2>More than<br/>code.</h2><p>Duke alum. Eagle Scout. Always curious.</p></div><div className="about-grid"><div className="photo-gallery"><div className="gallery-main"><img key={photo} src={photos[photo].src} alt={photos[photo].label} loading="lazy"/><span>{photos[photo].label}</span></div><div className="gallery-tabs">{photos.map((p,i)=><button key={p.src} aria-label={'View '+p.label} aria-pressed={i===photo} onClick={()=>setPhoto(i)}><img src={p.src} alt="" loading="lazy"/></button>)}</div></div><div className="about-copy"><h3>Curiosity is a habit.</h3><p>I studied computer science at Duke and have spent my career exploring how technology can solve real problems. Outside engineering, I enjoy fitness, travel, and learning new things.</p><div className="interest"><span>01</span> Fitness & training</div><div className="interest"><span>02</span> Travel & outdoors</div><div className="interest"><span>03</span> Building & learning</div></div></div></div></section>
      <section id="contact" className="band"><div className="shell section-layout reveal"><div className="section-intro"><p className="eyebrow">04 / CONTACT</p><h2>Let's<br/>connect.</h2><p>Have something interesting to discuss?</p></div><ContactForm/></div></section>
    </main><footer className="shell footer"><span>© {new Date().getFullYear()} Lorne Zhang</span><a href="#home">Back to top ↑</a></footer>
  </>
}
export default function App(){return <BrowserRouter><Portfolio/></BrowserRouter>}
