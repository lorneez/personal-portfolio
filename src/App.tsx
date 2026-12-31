import { useEffect, useRef, useState } from 'react'
import { BrowserRouter, useLocation } from 'react-router-dom'
import duke from '@/assets/duke_1.webp'
import graduation from '@/assets/duke_graduation.webp'
import japan1 from '@/assets/japan_1.webp'
import japan2 from '@/assets/japan_2.webp'
import financePreview from '@/assets/finance-live.webp'
import beautyPreview from '@/assets/beauty-live.webp'
import ContactForm from '@/components/ContactForm'

const roles = [
  { company: 'Meta', mark: '∞', color: '#659bff', role: 'Senior Software Engineer', period: '2025 — Present', description: 'Building scalable infrastructure and distributed systems at Meta.', tech: 'Infrastructure / Distributed systems / Software engineering' },
  { company: 'TikTok', mark: '♪', color: '#f4f4f5', role: 'Software Engineer · Effects', period: '2024 — 2025', description: 'Built creative tools and owned the AI Generated Effects feature on Effect House.', tech: 'Go / TypeScript / Infrastructure' },
  { company: 'Sparrow Labs', mark: 'S', color: '#c9b7ff', role: 'Software Engineer', period: '2022 — 2024', description: 'Developed full-stack applications and AWS infrastructure for enterprise clients. Previously interned here from 2020 to 2022.', tech: 'React / Node.js / AWS / DynamoDB' },
  { company: 'Capital One', mark: 'C', color: '#ff8f91', role: 'Software Engineering Intern', period: 'Summer 2021', description: 'Built internal developer tools and worked on cloud migration projects.', tech: 'Java / AWS' }
]
const photos = [{ src: graduation, label: 'Duke graduation · 2022' }, { src: japan1, label: 'Japan · Night' }, { src: japan2, label: 'Japan · Sunset' }, { src: duke, label: 'Duke University' }]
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
    document.documentElement.classList.add('reveal-ready')
    const navObserver = new IntersectionObserver(entries => {
      entries.forEach(e => { if(e.isIntersecting) setActive(e.target.id) })
    }, { rootMargin: '-15% 0px -55% 0px' })
    sections.forEach(s => { const el = document.getElementById(s.id); if(el) navObserver.observe(el) })
    return () => { observer.disconnect(); navObserver.disconnect(); document.documentElement.classList.remove('reveal-ready') }
  }, [])
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <header className="site-header"><nav className="nav-shell" aria-label="Main navigation">
      <a href="#home" className="wordmark" aria-label="Lorne Zhang home">LZ<span>.</span></a>
      <div className="nav-links">{sections.map(s => <a key={s.id} href={'#'+s.id} aria-current={active === s.id ? 'location' : undefined}>{s.label}</a>)}</div>
      <a className="nav-contact" href="#contact">Get in touch <span>↗</span></a>
    </nav></header>
    <main id="main">
      <section id="home" ref={hero} className="hero shell" onPointerMove={e => { if(e.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return; const b=e.currentTarget.getBoundingClientRect(); hero.current?.style.setProperty('--mx',((e.clientX-b.left)/b.width*100)+'%'); hero.current?.style.setProperty('--my',((e.clientY-b.top)/b.height*100)+'%') }}>
        <div className="hero-copy"><p className="eyebrow"><i className="signal"/> SOFTWARE ENGINEER / BAY AREA</p>
          <h1>Lorne Zhang<span>.</span><br/><em>Engineer.<br/>Builder.</em></h1>
          <p className="intro">Senior Software Engineer at Meta. I build reliable infrastructure and distributed systems, and turn my own ideas into products.</p>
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
      <section id="career" className="band"><div className="shell section-layout reveal"><div className="section-intro"><p className="eyebrow">01 / EXPERIENCE</p><h2>Building <br/>at scale.</h2><p>From consumer products to infrastructure.</p></div><div className="career-content"><div className="career-grid" role="group" aria-label="Explore career experience">{roles.map((r,i)=><button key={r.company} type="button" className={'career-card '+(role===i?'selected':'')} aria-pressed={role===i} onClick={()=>setRole(i)}><span className="company-mark" style={{color:r.color}}>{r.mark}</span><span><strong>{r.company}</strong><small>{r.role}</small><small>{r.period}</small></span></button>)}</div><div key={role} className="role-detail" aria-live="polite"><div><p className="eyebrow">CAREER / {String(role+1).padStart(2,'0')}</p><h3>{roles[role].company}</h3><p>{roles[role].description}</p><small>{roles[role].tech}</small></div><div className="timeline-map" aria-hidden="true">{roles.map((r,i)=><span key={r.company} className={role===i?'active':''} style={{'--node':r.color} as React.CSSProperties}><i/>{r.company}</span>)}</div></div></div></div></section>
      <section id="projects" className="band"><div className="shell section-layout reveal"><div className="section-intro"><p className="eyebrow">02 / SELECTED WORK</p><h2>Built and <br/>shipped.</h2><p>Independent products, real domains.</p></div><div className="project-grid">
        <a id="networth-tracker" className="project finance" href="https://www.networthing.app" target="_blank" rel="noopener noreferrer">
          <div className="project-copy"><p className="eyebrow">01 / FINTECH</p><h3>Networthing</h3><p>Model salary, bonuses and equity over a ten-year horizon, with personal wealth visualization.</p><span className="project-domain">networthing.app <span className="external-mark" aria-hidden="true"></span></span></div>
          <figure className="project-preview"><img src={financePreview} alt="Networthing public landing page with an illustrative example projection" loading="lazy" width="1200" height="592"/><figcaption>Actual public site · Example data, not personal finances</figcaption></figure>
        </a>
        <a className="project beauty" href="https://www.thingsiputonmyface.com" target="_blank" rel="noopener noreferrer">
          <div className="project-copy"><p className="eyebrow">02 / CONSUMER</p><h3>Things I Put on My Face</h3><p>A digital beauty vanity for organizing and discovering products, designed for sharing.</p><span className="project-domain">thingsiputonmyface.com <span className="external-mark" aria-hidden="true"></span></span></div>
          <figure className="project-preview"><img src={beautyPreview} alt="Things I Put on My Face public landing page with its pink vanity illustration" loading="lazy" width="1200" height="538"/><figcaption>Actual public site · Beauty vanity</figcaption></figure>
        </a>
      </div></div></section>
      <section id="about" className="band"><div className="shell section-layout reveal"><div className="section-intro"><p className="eyebrow">03 / BEYOND WORK</p><h2>More than <br/>code.</h2><p>Duke alum. Eagle Scout. Always curious.</p></div><div className="about-grid"><div className="photo-gallery"><div className="gallery-main"><img key={photo} src={photos[photo].src} alt={photos[photo].label} loading="lazy"/><span>{photos[photo].label}</span></div><div className="gallery-tabs">{photos.map((p,i)=><button key={p.src} aria-label={'View '+p.label} aria-pressed={i===photo} onClick={()=>setPhoto(i)}><img src={p.src} alt="" loading="lazy"/></button>)}</div></div><div className="about-copy"><h3>Curiosity is a habit.</h3><p>I earned my B.S. in Computer Science at Duke University (2018–2022) and became an Eagle Scout. Outside engineering, I enjoy fitness, travel, and learning new things.</p><div className="interest"><span>01</span> Fitness & training</div><div className="interest"><span>02</span> Travel & outdoors</div><div className="interest"><span>03</span> Building & learning</div></div></div></div></section>
      <section id="contact" className="band"><div className="shell section-layout reveal"><div className="section-intro"><p className="eyebrow">04 / CONTACT</p><h2>Let's <br/>connect.</h2><p>Have something interesting to discuss?</p></div><ContactForm/></div></section>
    </main><footer className="shell footer"><span>© {new Date().getFullYear()} Lorne Zhang</span><a href="#home">Back to top ↑</a></footer>
  </>
}
export default function App(){return <BrowserRouter><Portfolio/></BrowserRouter>}
