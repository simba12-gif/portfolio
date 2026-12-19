import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { FiGithub, FiLinkedin, FiCopy, FiPlus, FiArrowUpRight, FiX } from 'react-icons/fi'
import { PROJECTS, CONTACTS, REPOSITORIES, SKILL_GROUPS } from './data'
import ProfileNumbers from './ProfileNumbers'
import stage from './assets/hero-stage.jpg'
import SkillWaves from './sections/Skills'
import useProfiles from './useProfiles'
import event from './assets/hero-event.jpg'
import portrait from './assets/hero-portrait-transparent.png'

const links = [['work', 'Work (' + PROJECTS.length + ')'], ['about', 'About'], ['skills', 'Skills'], ['contact', 'Contact']]
const questions = [
  ['What are you studying?', 'I’m a Computer Science undergraduate specializing in artificial intelligence and machine learning.'],
  ['What do you build?', 'I build full-stack web applications, from a marketplace for local services to a tool for exploring SQL databases.'],
  ['How do you use generative AI?', 'In Auralis, I use LangGraph and retrieval-augmented generation to suggest replies based on what a customer has said.'],
  ['Where can I see your code?', 'Each project has a source link. You can also find my repositories on GitHub under simba12-gif.'],
  ['How can we get in touch?', 'Email me at ' + CONTACTS[0].value + ' or send me a message on LinkedIn.']
]

// Native document scrolling keeps trackpads, touch and keyboard input in sync.
function usePortfolioScroll() {
  useLayoutEffect(() => {
    const track = document.querySelector('main')
    const runway = track.parentElement
    const sidebar = document.querySelector('header nav')
    const desktop = matchMedia('(min-width: 1000px) and (min-height: 600px)')
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    let distance, frame, position = 0
    function paint() {
      const target = Math.min(distance, Math.max(0, scrollY * 1.6))
      position += (target - position) * (reduced.matches ? 1 : .16)
      if (Math.abs(target - position) < .25) position = target
      track.style.transform = 'translate3d(' + -position + 'px,0,0)'
      document.documentElement.style.setProperty('--progress', distance ? position / distance : 0)
      document.documentElement.style.setProperty('--nav', Math.max(0, 1 - position / 220))
      sidebar.inert = position >= 220
      frame = position === target ? 0 : requestAnimationFrame(paint)
    }
    function update() {
      if (!frame) paint()
    }
    function measure() {
      distance = desktop.matches ? track.scrollWidth - document.documentElement.clientWidth : 0
      runway.style.height = distance ? Math.ceil(distance / 1.6 + innerHeight) + 'px' : ''
      position = Math.min(distance, scrollY * 1.6)
      update()
    }
    function navigate(id, instant = false) {
      const section = document.getElementById(id)
      if (!section) return
      const top = distance ? section.offsetLeft / 1.6 : section.getBoundingClientRect().top + scrollY - 58
      window.scrollTo({ top, behavior: instant || reduced.matches ? 'instant' : 'smooth' })
    }
    function follow(e) {
      const link = e.target.closest('a[href^="#"]')
      if (!link || e.ctrlKey || e.metaKey) return
      e.preventDefault()
      history.pushState(null, '', link.hash)
      navigate(link.hash.slice(1))
    }
    function restore() { navigate(location.hash.slice(1) || 'home', true) }
    function focus(e) {
      if (!distance || !track.contains(e.target) || !e.target.matches(':focus-visible')) return
      const box = e.target.getBoundingClientRect()
      if (box.left < 80 || box.right > innerWidth) window.scrollTo(0, (position + box.left - innerWidth / 3) / 1.6)
    }
    function wheel(e) {
      if (distance && !e.ctrlKey && Math.abs(e.deltaX) > Math.abs(e.deltaY) && !document.querySelector('dialog[open]')) {
        e.preventDefault()
        window.scrollBy(0, e.deltaX / 1.6)
      }
    }
    measure()
    if (location.hash) restore()
    const observer = new ResizeObserver(measure)
    observer.observe(track)
    const events = { scroll: update, resize: measure, click: follow, popstate: restore, focusin: focus, wheel }
    for (const [name, fn] of Object.entries(events)) window.addEventListener(name, fn, { passive: name === 'scroll' })
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      for (const [name, fn] of Object.entries(events)) window.removeEventListener(name, fn)
    }
  }, [])
}

function Hero() {
  const reduced = useReducedMotion()
  const [index, setIndex] = useState(0)
  useEffect(() => {
    if (reduced) return
    const timer = setInterval(() => setIndex(i => i + 1), 3000)
    return () => clearInterval(timer)
  }, [reduced])
  return <section id="home">
    <div className="intro">
      <h1>Let’s create <em key={index}>{['ideas','apps','products','tools','things'][index % 5]}</em><i>things</i>
        <span>together.</span>
      </h1>
      <p>I’m Kaki Harshita, a Computer Science student building web apps with <strong>full-stack development and generative AI.</strong></p>
    </div>
    <div className="wordmark"><b>HARSHITA</b></div>
  </section>
}

function Heading({ id, title, count }) {
  return <section id={id} className="heading"><h2>My<br/>{title}</h2><em>({count})</em></section>
}

function Projects() {
  return <>
    <Heading id="work" title="Projects" count={PROJECTS.length}/>
    {PROJECTS.map(p => <article key={p.name} className="project">
      <a className="preview" href={p.live || p.github} target="_blank" rel="noreferrer">
        <img src={p.image} alt={p.name + ' preview'}/>
      </a>
      <div className="description">
        <small>{p.kicker}</small><h3>{p.name}</h3><p>{p.blurb}</p>
        <p className="project-tech">{p.tech.join(' · ')}</p>
        <div className="actions">{p.live && <a href={p.live} target="_blank" rel="noreferrer">Live project</a>}<a href={p.github} target="_blank" rel="noreferrer">Source code</a></div>
      </div>
    </article>)}
  </>
}

function About({ profiles }) {
  return <>
    <section id="about">
      <div className="person"><img src={portrait} alt="Kaki Harshita"/><div><h3>Kaki<br/>Harshita</h3><small>Creative Lead at OWASP</small></div></div>
      <div className="bio">
        <h3>I like building tools that make complex information easier to understand, <em>from the relationships in a database to the intent behind a conversation.</em></h3>
        <div><p>I’m <strong>Kaki Harshita</strong>, a Computer Science undergraduate specializing in AI and machine learning.</p><p>I work across interfaces, APIs and databases. My role as Creative Lead at OWASP also gives me a place to explore design.<br/><a className="dot" href="#contact">Get in touch</a></p></div>
      </div>
    </section>
    <section className="feature"><img src={stage} alt="Harshita speaking on stage"/><h2>Full stack developer<br/>&amp; <em>creative</em> lead</h2></section>
    <section className="numbers"><p><strong>Some numbers I’m proud of</strong><br/>A snapshot of my projects, coding practice and tools.</p>
      <ProfileNumbers profiles={profiles}/>
    </section>
  </>
}

function Skills({ names = Object.keys(REPOSITORIES) }) {
  const repos = Object.keys(REPOSITORIES).filter(name => names.includes(name))
  return <>
    <Heading id="skills" title="Skills" count={SKILL_GROUPS.flatMap(group => group.skills).length}/>
    <section className="toolkit" aria-label="Technology skills"><SkillWaves active/></section>
    <section className="stacks">
      <img src={event} alt=""/>
      <h3>Behind the <em>Code</em></h3>
      <div className="repositories">{repos.map(name =>
        <a key={name} href={'https://github.com/simba12-gif/' + encodeURIComponent(name)} target="_blank" rel="noreferrer">
          <strong>{name}</strong><small>{REPOSITORIES[name]}</small>
          <FiArrowUpRight aria-hidden="true"/>
        </a>
      )}</div>
    </section>
    <section className="faq"><h2>FAQ</h2><div>{questions.map(([q,a],i) =>
      <details key={q} name="faq" open={i===0}><summary><span>/ 0{i+1}</span>{q}<FiPlus/></summary><p>{a}</p></details>)}</div>
    </section>
  </>
}

function Contact() {
  const [copied, setCopied] = useState('')
  async function copy() {
    try { await navigator.clipboard.writeText(CONTACTS[0].value); setCopied('Copied!') }
    catch { setCopied('Select the address to copy it.') }
    setTimeout(() => setCopied(''), 2500)
  }
  return <footer id="contact">
    <div className="address"><h3>Let’s talk<span>.</span></h3><small>Email</small>
      <a href={CONTACTS[0].href}>{CONTACTS[0].value}</a><button onClick={copy} aria-label="Copy email"><FiCopy/></button>
      <p role="status">{copied}</p>
    </div>
    <div className="directory"><a href="#home" className="logo">HARSHITA</a>
      <div>{CONTACTS.slice(1).map(c => <a className="dot" key={c.label} href={c.href} target="_blank" rel="noreferrer">{c.label}</a>)}
      {[['home','Home'],...links.slice(0,3)].map(([id,name]) => <a className="dot" key={id} href={'#'+id}>{name}</a>)}</div>
      <small>© {new Date().getFullYear()} Kaki Harshita</small>
    </div>
  </footer>
}

export default function App() {
  usePortfolioScroll()
  const profiles = useProfiles()
  const menu = useRef(null)
  const navigation = links.map(([id,label]) => <a key={id} href={'#'+id} onClick={()=>menu.current.close()}>{label}</a>)
  return <>
    <header><a href="#home" className="logo">HARSHITA</a>
      <button className="hamburger" aria-label="Open menu" onClick={()=>menu.current.showModal()}/>
      <nav>{navigation}</nav>
      <aside>{[FiLinkedin,FiGithub].map((Icon,i)=><a key={i} aria-label={CONTACTS[i+1].label} href={CONTACTS[i+1].href} target="_blank" rel="noreferrer"><Icon/></a>)}</aside>
    </header>
    <div className="runway"><main>
      <Hero/>
      <Projects/><About profiles={profiles}/><Skills names={profiles.github?.names}/><Contact/>
    </main></div>
    <dialog ref={menu} aria-label="Navigation"><button className="close" aria-label="Close menu" onClick={()=>menu.current.close()}><FiX/></button>
      <nav>{navigation}</nav>
    </dialog>
  </>
}
