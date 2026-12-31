import { useEffect, useRef, useState, type CSSProperties, type TouchEvent } from 'react'
import { BrowserRouter, useLocation } from 'react-router-dom'
import portrait from '@/assets/duke_1.webp'
import graduation from '@/assets/duke_graduation.webp'
import japanNight from '@/assets/japan_1.webp'
import japanSunset from '@/assets/japan_2.webp'
import financeDesktop from '@/assets/finance-desktop.webp'
import financeMobile from '@/assets/finance-mobile.webp'
import beautyDesktop from '@/assets/beauty-desktop.webp'
import beautyMobile from '@/assets/beauty-mobile.webp'
import ContactForm from '@/components/ContactForm'

const sections = [
  { id: 'home', label: 'Home' }, { id: 'career', label: 'Experience' },
  { id: 'projects', label: 'Work' }, { id: 'about', label: 'About' }, { id: 'contact', label: 'Contact' },
] as const
type SectionId = typeof sections[number]['id']

// Career facts are from the existing public portfolio, with internal team details omitted.
const roles = [
  { company: 'Capital One', year: '2021', period: 'Summer 2021', title: 'Software Engineering Intern', color: '#f09b94', logo: '', summary: 'An early foundation in cloud engineering.', details: ['Built internal developer tools to improve productivity.', 'Contributed to cloud migration projects using AWS.'], tech: ['Java', 'AWS'] },
  { company: 'Sparrow Labs', year: '2022', period: '2020–2024 · Intern to engineer', title: 'Software Engineer', color: '#c8b6f1', logo: '', summary: 'From full-stack products to cloud infrastructure.', details: ['Developed full-stack applications for enterprise clients.', 'Built AWS infrastructure and supported reliable application delivery.'], tech: ['React', 'Node.js', 'AWS', 'DynamoDB'] },
  { company: 'TikTok', year: '2024', period: '2024–2025', title: 'Software Engineer · Effects', color: '#8cdce7', logo: 'tiktok', summary: 'Creative tooling at consumer scale.', details: ['Developed creative tools and filters on the Effects team.', 'Owned and delivered AI Generated Effects on TikTok Effect House.'], tech: ['Go', 'TypeScript', 'Infrastructure'] },
  { company: 'Meta', year: '2025', period: '2025–Present', title: 'Senior Software Engineer', color: '#92bafc', logo: 'meta', summary: 'The systems behind the things we use.', details: ['Building scalable infrastructure and distributed systems at Meta.', 'Focused on systems engineering and reliability.'], tech: ['Infrastructure', 'Distributed systems', 'Software engineering'] },
]
// Brand icon paths from Simple Icons (CC0; brand marks remain their owners’ trademarks).
const companyPaths: Record<string,string> = {"meta": "M6.915 4.03c-1.968 0-3.683 1.28-4.871 3.113C.704 9.208 0 11.883 0 14.449c0 .706.07 1.369.21 1.973a6.624 6.624 0 0 0 .265.86 5.297 5.297 0 0 0 .371.761c.696 1.159 1.818 1.927 3.593 1.927 1.497 0 2.633-.671 3.965-2.444.76-1.012 1.144-1.626 2.663-4.32l.756-1.339.186-.325c.061.1.121.196.183.3l2.152 3.595c.724 1.21 1.665 2.556 2.47 3.314 1.046.987 1.992 1.22 3.06 1.22 1.075 0 1.876-.355 2.455-.843a3.743 3.743 0 0 0 .81-.973c.542-.939.861-2.127.861-3.745 0-2.72-.681-5.357-2.084-7.45-1.282-1.912-2.957-2.93-4.716-2.93-1.047 0-2.088.467-3.053 1.308-.652.57-1.257 1.29-1.82 2.05-.69-.875-1.335-1.547-1.958-2.056-1.182-.966-2.315-1.303-3.454-1.303zm10.16 2.053c1.147 0 2.188.758 2.992 1.999 1.132 1.748 1.647 4.195 1.647 6.4 0 1.548-.368 2.9-1.839 2.9-.58 0-1.027-.23-1.664-1.004-.496-.601-1.343-1.878-2.832-4.358l-.617-1.028a44.908 44.908 0 0 0-1.255-1.98c.07-.109.141-.224.211-.327 1.12-1.667 2.118-2.602 3.358-2.602zm-10.201.553c1.265 0 2.058.791 2.675 1.446.307.327.737.871 1.234 1.579l-1.02 1.566c-.757 1.163-1.882 3.017-2.837 4.338-1.191 1.649-1.81 1.817-2.486 1.817-.524 0-1.038-.237-1.383-.794-.263-.426-.464-1.13-.464-2.046 0-2.221.63-4.535 1.66-6.088.454-.687.964-1.226 1.533-1.533a2.264 2.264 0 0 1 1.088-.285z", "tiktok": "M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"}
const architecture = [
  { name: 'Request', caption: 'A client sends work to the system. The goal is a predictable, clear boundary.' },
  { name: 'Route', caption: 'A routing layer distributes work across available workers to balance load.' },
  { name: 'Process', caption: 'Independent workers can handle tasks in parallel and scale out as demand grows.' },
  { name: 'Store', caption: 'Durable storage keeps state available beyond any individual worker.' },
]
const products = [
  { id: 'networth-tracker', index: '01', theme: 'finance', name: 'Networthing', category: 'FINTECH / PERSONAL FINANCE', tagline: 'See the whole picture.', description: 'Compensation is more than a salary. Networthing brings salary, bonuses and equity together in a ten-year projection, making the path ahead easier to visualize.', value: ['Model salary, bonus and RSU vest schedules', 'Explore a long-term wealth projection', 'Try the public tool without an account'], url: 'https://www.networthing.app', host: 'networthing.app', desktop: financeDesktop, mobile: financeMobile, caption: 'Live public Networthing interface. Example data from the site, not my personal finances.' },
  { id: 'beauty-vanity', index: '02', theme: 'beauty', name: 'Things I Put on My Face', category: 'CONSUMER / BEAUTY & LIFESTYLE', tagline: 'A space for the things you love.', description: 'Beauty collections deserve more than a list. A digital vanity brings makeup and skincare together in a personal space to discover, organize and decorate.', value: ['Explore beauty products', 'Arrange a personal vanity and its drawers', 'Designed around a shareable beauty identity'], url: 'https://www.thingsiputonmyface.com', host: 'thingsiputonmyface.com', desktop: beautyDesktop, mobile: beautyMobile, caption: 'Live vanity builder, Seoul Morning scene. Shown empty as a new guest vanity.' },
]
const photos = [
  { src: japanSunset, label: 'Japan · Sunset', alt: 'Lorne in Japan at sunset' },
  { src: graduation, label: 'Duke · Graduation 2022', alt: 'Lorne and friends celebrating graduation at Duke University' },
  { src: japanNight, label: 'Japan · At night', alt: 'Lorne during a trip to Japan at night' },
  { src: portrait, label: 'Duke University', alt: 'Portrait of Lorne Zhang at Duke University' },
]

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <svg className="arrow" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d={diagonal ? 'M5 19 19 5M8 5h11v11' : 'M4 12h15m-6-6 6 6-6 6'} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/></svg>
}
function SectionLabel({ number, children }: { number: string, children: React.ReactNode }) {
  return <p className="section-label"><span>{number}</span><i/>{children}</p>
}
function Mark({ role }: { role: typeof roles[number] }) {
  return role.logo ? <svg viewBox="0 0 24 24" className="company-logo" aria-label={role.company} role="img"><path d={companyPaths[role.logo]} fill="currentColor"/></svg> : <span className="company-wordmark">{role.company === 'Capital One' ? 'Capital One' : 'sparrow'}</span>
}
function Architecture() {
  const [active, setActive] = useState(1)
  return <figure className="architecture">
    <div className="architecture-top"><span>ENGINEERING INTERESTS</span><span className="legend"><i/> CONCEPTUAL MODEL</span></div>
    <div className="architecture-diagram">
      <svg viewBox="0 0 600 224" className="architecture-lines" aria-hidden="true" preserveAspectRatio="none">
        <defs><linearGradient id="lineGradient"><stop stopColor="#c3d7f0" stopOpacity=".2"/><stop offset=".5" stopColor="#b9f5e6"/><stop offset="1" stopColor="#c3d7f0" stopOpacity=".2"/></linearGradient></defs>
        <path d="M78 112H228M228 112Q300 112 345 36H420M228 112H420M228 112Q300 112 345 188H420M420 36Q485 36 522 112M420 112H522M420 188Q485 188 522 112" fill="none" stroke="#50667a" strokeWidth="1.5"/>
        <path className="data-path" d="M78 112H228H420H522" stroke="url(#lineGradient)" strokeWidth="2" fill="none" strokeDasharray="7 12"/>
        <path className="data-path alternate" d="M228 112Q300 112 345 36H420Q485 36 522 112" stroke="#7fb2f0" strokeWidth="1.5" fill="none" strokeDasharray="4 13"/>
        <path className="data-path alternate" d="M228 112Q300 112 345 188H420Q485 188 522 112" stroke="#7fb2f0" strokeWidth="1.5" fill="none" strokeDasharray="4 13"/>
        {[36,112,188].map(y=><rect key={y} x="397" y={y-14} width="46" height="28" rx="5" fill="#152331" stroke="#7993a6" opacity={active===2?1:.6}/>)}
      </svg>
      {architecture.map((n,i)=><button key={n.name} className={'system-node node-'+i+(i===active?' selected':'')} type="button" aria-pressed={i===active} onClick={()=>setActive(i)}><i/><span>{n.name}</span></button>)}
    </div>
    <figcaption aria-live="polite"><strong>{architecture[active].name}</strong> {architecture[active].caption}<small>Illustrative distributed-system pattern, not an employer architecture.</small></figcaption>
  </figure>
}
function Showcase({ product }: { product: typeof products[number] }) {
  const [mode, setMode] = useState<'desktop'|'mobile'>(()=>window.matchMedia('(max-width: 700px)').matches?'mobile':'desktop')
  return <article id={product.id} className={'showcase '+product.theme} aria-labelledby={'project-'+product.index}>
    <div className="showcase-inner">
      <div className="project-header">
        <div><p className="project-kicker"><span>0{Number(product.index)}</span> / {product.category}</p><h3 id={'project-'+product.index}>{product.name}</h3><p className="project-tagline">{product.tagline}</p></div>
        <div className="project-story"><p>{product.description}</p><ul>{product.value.map(v=><li key={v}>{v}</li>)}</ul><a className="visit-link" href={product.url} target="_blank" rel="noopener noreferrer">Visit {product.host}<Arrow diagonal/></a></div>
      </div>
      <div className="product-gallery">
        <div className="preview-bar"><span><i/> CAPTURED FROM PRODUCTION</span><div className="view-switch" role="group" aria-label={product.name+' preview device'}>{(['desktop','mobile'] as const).map(v=><button key={v} aria-pressed={mode===v} onClick={()=>setMode(v)} type="button">{v==='desktop'?'Desktop':'Mobile'}</button>)}</div></div>
        <div className={'device-composition view-'+mode}>
          <figure className="desktop-device"><div className="browser-bar"><span/><span/><span/><small>{product.host}</small></div><img src={product.desktop} alt={product.name+' actual desktop interface'} loading="lazy" decoding="async" width="1440" height={product.theme==='finance'?710:900}/></figure>
          <figure className="phone-device"><div className="phone-screen"><img src={product.mobile} alt={product.name+' actual mobile interface'} loading="lazy" decoding="async" width="390" height="844"/></div></figure>
        </div>
        <p className="preview-caption">{product.caption}</p>
      </div>
    </div>
  </article>
}
function Gallery() {
  const [current,setCurrent]=useState(0)
  const dialog=useRef<HTMLDialogElement>(null)
  const opener=useRef<HTMLButtonElement>(null)
  const start=useRef<number|null>(null)
  const change=(step:number)=>setCurrent(i=>(i+step+photos.length)%photos.length)
  const touchStart=(e:TouchEvent)=>{start.current=e.touches[0].clientX}
  const touchEnd=(e:TouchEvent)=>{ if(start.current!==null){const delta=e.changedTouches[0].clientX-start.current;if(Math.abs(delta)>45)change(delta>0?-1:1)}start.current=null }
  const open=()=>dialog.current?.showModal()
  const close=()=>dialog.current?.close()
  return <div className="editorial-gallery">
    <div className="gallery-main-wrap">
      <button ref={opener} type="button" className="gallery-main" onClick={open} onTouchStart={touchStart} onTouchEnd={touchEnd} aria-label={'Enlarge '+photos[current].label}><img key={current} src={photos[current].src} alt={photos[current].alt} loading="lazy" decoding="async"/><span className="enlarge">View photo <Arrow diagonal/></span></button>
      <div className="gallery-caption"><span aria-live="polite">{photos[current].label}</span><span>{String(current+1).padStart(2,'0')} / 04</span><div className="gallery-arrows"><button type="button" onClick={()=>change(-1)} aria-label="Previous photo">←</button><button type="button" onClick={()=>change(1)} aria-label="Next photo">→</button></div></div>
    </div>
    <div className="gallery-strips" aria-label="Choose a photo">{photos.map((p,i)=><button type="button" key={p.src} onClick={()=>setCurrent(i)} aria-pressed={current===i} aria-label={'View '+p.label}><img src={p.src} alt="" loading="lazy" decoding="async"/><span>{String(i+1).padStart(2,'0')}</span></button>)}</div>
    <dialog ref={dialog} className="lightbox" aria-label="Personal photography gallery" onClose={()=>opener.current?.focus()} onClick={e=>{if(e.target===e.currentTarget)close()}} onKeyDown={e=>{if(e.key==='ArrowLeft'){e.preventDefault();change(-1)}if(e.key==='ArrowRight'){e.preventDefault();change(1)}}}>
      <div className="lightbox-inner"><button autoFocus type="button" className="lightbox-close" onClick={close} aria-label="Close photo viewer">×</button><img src={photos[current].src} alt={photos[current].alt} onTouchStart={touchStart} onTouchEnd={touchEnd}/><div className="lightbox-controls"><button type="button" onClick={()=>change(-1)} aria-label="Previous enlarged photo">←</button><p aria-live="polite">{photos[current].label}</p><button type="button" onClick={()=>change(1)} aria-label="Next enlarged photo">→</button></div></div>
    </dialog>
  </div>
}
function Portfolio() {
  const location=useLocation()
  const [active,setActive]=useState<SectionId>('home')
  const [menu,setMenu]=useState(false)
  const [selected,setSelected]=useState(3)
  const hero=useRef<HTMLElement>(null)
  const menuButton=useRef<HTMLButtonElement>(null)
  const navPanel=useRef<HTMLDivElement>(null)
  const role=roles[selected]
  useEffect(()=>{
    const id=location.hash.slice(1)||(location.pathname==='/career'?'career':location.pathname==='/projects'?'projects':'home')
    document.getElementById(id)?.scrollIntoView({behavior:'auto'})
  },[location.pathname,location.hash])
  useEffect(()=>{
    let frame=0
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)')
    function update(){
      frame=0
      const offset=window.scrollY
      const max=document.documentElement.scrollHeight-window.innerHeight
      document.documentElement.style.setProperty('--progress',max>0?String(offset/max):'0')
      const box=hero.current?.getBoundingClientRect()
      if(box&&!reduced.matches)hero.current?.style.setProperty('--hero-scroll',String(Math.min(1,Math.max(0,-box.top/Math.max(box.height,1)))))
      let next:SectionId='home'
      for(const s of sections){if((document.getElementById(s.id)?.getBoundingClientRect().top??Infinity)<=window.innerHeight*.32)next=s.id}
      if(max>0&&offset>=max-5)next='contact'
      setActive(next)
    }
    const request=()=>{if(!frame)frame=requestAnimationFrame(update)}
    request();window.addEventListener('scroll',request,{passive:true});window.addEventListener('resize',request,{passive:true});reduced.addEventListener('change',request)
    let observer:IntersectionObserver|undefined
    if('IntersectionObserver'in window){
      observer=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('entered');observer?.unobserve(e.target)}}),{threshold:.08})
      document.querySelectorAll('[data-enter]').forEach(el=>observer?.observe(el))
    }
    return()=>{cancelAnimationFrame(frame);observer?.disconnect();window.removeEventListener('scroll',request);window.removeEventListener('resize',request);reduced.removeEventListener('change',request)}
  },[])
  useEffect(()=>{
    if(!menu)return
    const handler=(e:KeyboardEvent)=>{if(e.key==='Escape'){setMenu(false);menuButton.current?.focus()}}
    const outside=(e:PointerEvent)=>{if(!navPanel.current?.contains(e.target as Node)&&!menuButton.current?.contains(e.target as Node))setMenu(false)}
    document.addEventListener('keydown',handler);document.addEventListener('pointerdown',outside)
    return()=>{document.removeEventListener('keydown',handler);document.removeEventListener('pointerdown',outside)}
  },[menu])
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <header className="site-header"><nav className="nav-shell" aria-label="Main navigation">
      <a href="#home" className="wordmark" aria-label="Lorne Zhang home"><span>LZ.</span><span className="wordmark-name">LORNE ZHANG</span></a>
      <div className="desktop-nav">{sections.slice(1).map(s=><a key={s.id} href={'#'+s.id} aria-current={active===s.id?'location':undefined}>{s.label}</a>)}</div>
      <a href="#contact" className="header-cta">Let's talk <Arrow diagonal/></a>
      <button ref={menuButton} className="menu-toggle" type="button" aria-expanded={menu} aria-controls="mobile-nav" onClick={()=>setMenu(v=>!v)}><span>{menu?'Close':'Menu'}</span><i className={menu?'open':''}/></button>
      <div ref={navPanel} id="mobile-nav" className={'mobile-nav '+(menu?'open':'')} inert={!menu}>{sections.map((s,i)=><a key={s.id} href={'#'+s.id} aria-current={active===s.id?'location':undefined} onClick={()=>setMenu(false)}><small>0{i+1}</small>{s.label}<Arrow diagonal/></a>)}</div>
    </nav><div className="scroll-progress" aria-hidden="true"/></header>
    <main id="main">
      <section ref={hero} id="home" tabIndex={-1} className="hero" onPointerMove={e=>{if(e.pointerType!=='mouse'||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;const b=e.currentTarget.getBoundingClientRect();hero.current?.style.setProperty('--pointer-x',String((e.clientX-b.left)/b.width-.5));hero.current?.style.setProperty('--pointer-y',String((e.clientY-b.top)/b.height-.5))}} onPointerLeave={()=>{hero.current?.style.setProperty('--pointer-x','0');hero.current?.style.setProperty('--pointer-y','0')}}>
        <div className="hero-inner shell">
          <div className="hero-copy">
            <p className="hero-kicker"><span className="live-dot"/> <strong className="hero-name">Lorne Zhang</strong> <span className="divider"/> SAN FRANCISCO BAY AREA</p>
            <h1><span>Systems that</span><span>scale.</span><em>Ideas that ship.</em></h1>
            <p className="hero-intro">I'm Lorne Zhang, a <strong>Senior Software Engineer at Meta</strong> and independent product builder. I work where infrastructure, distributed systems and curiosity meet.</p>
            <div className="hero-actions"><a className="button primary" href="#projects">Explore my work <Arrow diagonal/></a><a className="text-link" href="#career">My journey <Arrow/></a></div>
          </div>
          <div className="hero-art">
            <div className="art-grid" aria-hidden="true"/>
            <div className="portrait"><img src={portrait} alt="Portrait of Lorne Zhang" width="828" height="1006" fetchPriority="high"/><div className="portrait-overlay"/></div>
            <svg className="orbits" viewBox="0 0 600 620" aria-hidden="true"><defs><radialGradient id="orbitDot"><stop stopColor="#d6f9ff"/><stop offset="1" stopColor="#8ae1d6" stopOpacity=".35"/></radialGradient></defs><g className="orbit-spin"><ellipse cx="300" cy="310" rx="268" ry="116" transform="rotate(-41 300 310)" stroke="#b7d1e9" strokeOpacity=".5" fill="none"/><circle cx="98" cy="467" r="5" fill="url(#orbitDot)"/></g><ellipse cx="300" cy="310" rx="259" ry="115" transform="rotate(44 300 310)" stroke="#9cb8d3" strokeOpacity=".22" fill="none"/><ellipse cx="300" cy="310" rx="210" ry="262" stroke="#9cb8d3" strokeOpacity=".15" strokeDasharray="2 10" fill="none"/><circle cx="300" cy="310" r="290" stroke="#9cb8d3" strokeOpacity=".11" fill="none"/></svg>
            <div className="hero-annotation"><span>01 — PORTRAIT</span><span>ENGINEER / BUILDER</span></div>
            <div className="hero-chip"><i/> CURRENTLY AT META</div>
          </div>
          <div className="hero-footer"><span><i/> INFRASTRUCTURE &amp; DISTRIBUTED SYSTEMS</span><span>INDEPENDENT PRODUCTS <b>02</b></span><a href="#career" aria-label="Scroll to experience">SCROLL TO EXPLORE <span>↓</span></a></div>
        </div>
      </section>
      <section id="career" tabIndex={-1} className="career section">
        <div className="shell">
          <div className="section-heading"><div><SectionLabel number="01">EXPERIENCE</SectionLabel><h2>From building<br/><em>to scaling.</em></h2></div><p>Four companies, one constant: a fascination with making software work better.</p></div>
          <div className="career-journey" data-enter>
            <div className="career-rail" style={{'--career-progress':selected/3} as CSSProperties} role="group" aria-label="Career timeline">{roles.map((r,i)=><button type="button" key={r.company} className={'career-stop '+(selected===i?'active':'')} style={{'--company':r.color} as CSSProperties} onClick={()=>setSelected(i)} aria-pressed={selected===i} aria-controls="career-detail"><span className="career-year">{r.year}{i===3&&<small>NOW</small>}</span><span className="rail-dot"/><span className="career-company">{r.company}</span><span className="stop-arrow"><Arrow/></span></button>)}</div>
            <div id="career-detail" className="career-detail" style={{'--company':role.color} as CSSProperties} aria-live="polite"><div key={selected} className="role-content"><div className="role-brand"><Mark role={role}/><span>{role.period}</span></div><h3>{role.title}</h3><p className="role-summary">{role.summary}</p><ul>{role.details.map(d=><li key={d}>{d}</li>)}</ul><div className="tech-list">{role.tech.map(t=><span key={t}>{t}</span>)}</div></div><div className="role-index">0{selected+1}<span>/ 04</span></div></div>
          </div>
          <div className="systems-block" data-enter><div><p className="section-label"><span>THE PRINCIPLES</span><i/> INTERACTIVE</p><h3>Think in systems.</h3><p>Reliability, parallelism and clear abstractions are what make infrastructure interesting to me.</p></div><Architecture/></div>
        </div>
      </section>
      <section id="projects" tabIndex={-1} className="work section">
        <div className="shell section-heading work-heading"><div><SectionLabel number="02">INDEPENDENT WORK</SectionLabel><h2>Built with intent.<br/><em>Shipped for real.</em></h2></div><p>Two live products, two different worlds. My own experiments in making useful things.</p></div>
        <div className="showcase-stack shell">{products.map(product=><Showcase key={product.id} product={product}/>)}</div>
      </section>
      <section id="about" tabIndex={-1} className="about section"><div className="shell">
        <div className="about-top"><SectionLabel number="03">BEHIND THE SCREEN</SectionLabel><span>PERSONAL / FIELD NOTES</span></div>
        <div className="about-layout"><div className="about-copy" data-enter><h2>More than<br/><em>the code.</em></h2><p className="about-lead">Life outside the terminal is just as important as what happens inside it.</p><p>I studied Computer Science at Duke University and earned the rank of Eagle Scout. I love building independent products, training, traveling, and picking up things I don't know yet.</p><div className="about-index"><div><span>01</span><strong>Duke University</strong><small>B.S. Computer Science · 2022</small></div><div><span>02</span><strong>Eagle Scout</strong><small>Leadership &amp; service</small></div><div><span>03</span><strong>Fitness, travel &amp; entrepreneurship</strong><small>Always learning</small></div></div></div><Gallery/></div>
      </div></section>
      <section id="contact" tabIndex={-1} className="contact section"><div className="shell contact-layout"><div className="contact-copy"><SectionLabel number="04">CONTACT</SectionLabel><h2>Good things<br/>start with <em>hello.</em></h2><p>Ideas, interesting problems, or just a conversation. I'd love to hear from you.</p><span className="contact-location"><i/> BASED IN THE BAY AREA</span></div><ContactForm/></div></section>
    </main>
    <footer className="site-footer"><div className="shell footer-inner"><div><a className="footer-mark" href="#home">LZ.</a><span>Made with curiosity. © {new Date().getFullYear()} Lorne Zhang</span></div><a className="text-link" href="#home">Back to top <span>↑</span></a></div></footer>
  </>
}
export default function App(){return <BrowserRouter><Portfolio/></BrowserRouter>}
