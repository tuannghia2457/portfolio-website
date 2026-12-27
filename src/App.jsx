import { useEffect } from 'react'
import { achievements, profile, timeline, work } from './content'

const cvRequest = `mailto:${profile.email}?subject=CV%20request&body=Hi%20Nghia%2C%0A%0ACould%20you%20share%20your%20CV%3F`
const links = [
  ['Email', `mailto:${profile.email}`],
  profile.cvUrl ? ['CV', profile.cvUrl] : ['Request CV', cvRequest],
  ['Google Scholar', profile.scholarUrl],
  ['GitHub', profile.githubUrl],
  ['LinkedIn', profile.linkedinUrl],
].filter(([, href]) => href)

function ProfileLinks({ items }) {
  return <ul className="links">{items.map(([label, href]) => <li key={label}><a href={href}>{label}</a></li>)}</ul>
}

export default function App() {
  // The browser looks for the #fragment before React has rendered, so scroll to it once here.
  useEffect(() => { document.getElementById(window.location.hash.slice(1))?.scrollIntoView() }, [])

  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="site-header">
      <div className="page grid">
        <a className="home" href="#top">{profile.name}</a>
        <nav aria-label="Sections"><ul className="links">
          <li><a href="#research">Research</a></li>
          <li><a href="#experience">Experience</a></li>
          <li><a href="#achievements">Achievements</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul></nav>
      </div>
    </header>

    <main id="main" className="page home-page" tabIndex={-1}>
      <section id="top" className="intro grid" aria-labelledby="name">
        <img className="portrait" src="/images/portrait.jpg" alt="Nghia in a UTS polo shirt" width="480" height="600" fetchpriority="high" />
        <div>
          <h1 id="name">{profile.name}</h1>
          <p className="vietnamese-name" lang="vi">{profile.vietnameseName}</p>
          <p>I’m an AI student at the University of Technology Sydney, based in Ho Chi Minh City, and a co-founder of Odylytics.</p>
          <p>I work on computer vision and robotics, mainly UAV localization and perception: how a drone or robot works out where it is and what is around it. I do this at IMACS, a research institute at Ho Chi Minh City University of Technology (HCMUT), and as an intern at IVS. I’m also interested in trustworthy AI.</p>
          <ProfileLinks items={links} />
        </div>
      </section>

      <section id="research" aria-labelledby="research-title">
        <h2 id="research-title">Selected research and projects</h2>
        {work.map(item => <article key={item.id} id={item.id} className="entry grid">
          <div>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
            {item.link && <p><a href={item.link.href}>{item.link.label}</a></p>}
          </div>
          <ul className="note" aria-label="Affiliation and dates">{item.note.map(line => <li key={line}>{line}</li>)}</ul>
        </article>)}
      </section>

      <section id="experience" aria-labelledby="experience-title">
        <h2 id="experience-title">Experience and education</h2>
        <ol className="rows">{timeline.map(item => <li key={item.title} className="grid">
          <span className="note">{item.period}</span>
          <div>
            <h3>{item.title}</h3>
            <p>{item.href ? <a href={item.href}>{item.place}</a> : item.place}</p>
            {item.detail && <p className="detail">{item.detail}</p>}
          </div>
        </li>)}</ol>
      </section>

      <section id="achievements" aria-labelledby="achievements-title">
        <h2 id="achievements-title">Selected achievements, 2026</h2>
        <ul className="rows tight">{achievements.map(item => <li key={item.event} id={item.id} className="grid">
          <strong>{item.result}</strong>
          <p><a href={item.href}>{item.event}</a>{item.project && <span className="detail">{item.project}</span>}</p>
        </li>)}</ul>
      </section>
    </main>

    <footer id="contact" className="page" aria-labelledby="contact-title">
      <div className="grid"><div>
        <h2 id="contact-title">Contact</h2>
        <p>Email is the best way to reach me: <a href={`mailto:${profile.email}`}>{profile.email}</a></p>
        <ProfileLinks items={links.slice(1)} />
      </div></div>
    </footer>
  </>
}
