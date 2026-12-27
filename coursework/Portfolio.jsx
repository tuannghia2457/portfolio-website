import { useEffect } from 'react'
import SectionRail from './SectionRail.jsx'
import { anchors, courses, evidence } from './evidence.js'
import { learningPlan as plan } from './learning-plan.js'

const sections = [
  { id: 'intro', title: 'Intro' }, ...plan.goals.map((goal, i) => ({ id: goal.id, title: `Goal ${i + 1}` })),
  ...evidence.map(({ id, title }) => ({ id, title })), { id: 'certificates', title: 'Courses' }, { id: 'awards', title: 'Awards' }, { id: 'next', title: '2027' },
]

const External = ({ href, children }) => <a href={href} target="_blank" rel="noreferrer">{children} <span aria-hidden="true">↗</span></a>
const Tags = ({ items }) => <ul className="tags">{items.map(item => <li key={item}>{item}</li>)}</ul>
const Title = ({ id, children }) => <h2 id={id}>{children}<span className="period">.</span></h2>

function EvidenceLink({ item }) {
  const meta = [item.date, item.ref && `Appendix ${item.ref}`].filter(Boolean).map(text => <span className="small" key={text}> · {text}</span>)
  if (item.to) return <a href={anchors[item.to]}>{item.text}{meta} <span aria-hidden="true">↓</span></a>
  if (item.href) return <External href={item.href}>{item.text}{meta}</External>
  return <span>{item.text}{meta}</span>
}

function Goal({ goal, number }) {
  return <article id={goal.id} className="card goal" aria-labelledby={`${goal.id}-title`}>
    <header><span className="small accent">Goal {number}</span><h3 id={`${goal.id}-title`}>{goal.title}</h3>
      <Tags items={[goal.kind, `${goal.hours} hours planned`, `SFIA level ${goal.sfia[0]} to ${goal.sfia[1]}`]} /></header>
    <div className="block"><h4>Planned (A1)</h4><p>{goal.planned}</p></div>
    <div className="block"><h4>What I did</h4><ul className="bullets">{goal.did.map(line => <li key={line}>{line}</li>)}</ul></div>
    <div className="block"><h4>Evidence</h4><ul className="plain">{goal.evidence.map(item => <li key={item.text}><EvidenceLink item={item} /></li>)}</ul></div>
    {goal.gap && <div className="gap"><h4>Changed from plan</h4><p>{goal.gap}</p></div>}
  </article>
}

function Detail({ item }) {
  return <article id={item.id} className="card detail" aria-labelledby={`${item.id}-title`}>
    <header><span className="small accent">{item.kind}</span><h3 id={`${item.id}-title`}>{item.title}</h3>{item.link && <External href={item.link.href}>{item.link.text}</External>}</header>
    <p className="muted">{item.summary}</p>
    <dl className="facts">{item.facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
    {item.photo && <figure><img src={item.photo.src} alt={item.photo.alt} width="960" height="640" loading="lazy" /><figcaption className="small">{item.photo.caption}</figcaption></figure>}
    {item.approach && <div className="block"><h4>{item.approachTitle ?? 'Technical approach'}</h4><p>{item.approach}</p></div>}
    <div className="block"><h4>{item.listTitle}</h4><ul className="bullets">{item.list.map(line => <li key={line}>{line}</li>)}</ul></div>
    <div className="block"><h4>Technologies and fields</h4><Tags items={item.tags} /></div>
    {item.result && <div className="block"><h4>{item.resultTitle ?? 'Results'}</h4><p>{item.result}</p></div>}
    {item.certificates && <div className="block"><h4>Certificates</h4><ul className="certificates">{item.certificates.map(entry => <li key={entry.type}>
      <img src={entry.src} alt="" width="720" height="509" loading="lazy" />
      <div><span className="small accent">{entry.type}</span><External href={entry.href}>{entry.title}</External></div>
    </li>)}</ul></div>}
  </article>
}

export default function Portfolio() {
  // The browser looks for the #fragment before React has rendered, so scroll to it once here.
  useEffect(() => { document.getElementById(window.location.hash.slice(1))?.scrollIntoView() }, [])

  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="site-header">
      <a className="brand" href="#intro"><img src="/images/personal-images/pixel.png" alt="" width="40" height="40" />43030 portfolio</a>
      <nav aria-label="Sections"><a href="#goals">Goals</a><a href="#evidence">Evidence</a><a href="#awards">Awards</a><a href="#next">2027</a></nav>
    </header>
    <SectionRail sections={sections} />
    <main id="main" tabIndex={-1}>
      <section id="intro" className="intro" aria-labelledby="page-title">
        <p className="small">Assessment 3 / 43030 Professional Practice in Computing</p>
        <h1 id="page-title">Professional learning portfolio<span className="period">.</span></h1>
        <p className="small">{plan.session}</p>
        <p className="lead">{plan.intro}</p>
        <p className="card note">{plan.whyHere}</p>
        <dl className="stats">{plan.stats.map(stat => <div className="card" key={stat.label}><dt>{stat.label}</dt><dd>{stat.value}</dd></div>)}</dl>
        <ul className="pathway">{plan.pathway.map(step => <li className="card" key={step.label}><span className="small">{step.label}</span><strong>{step.role}</strong><span className="muted">{step.org}</span></li>)}</ul>
      </section>

      <section id="goals" aria-labelledby="goals-title">
        <Title id="goals-title">Goals and evidence</Title>
        <div className="stack">{plan.goals.map((goal, i) => <Goal key={goal.id} goal={goal} number={i + 1} />)}</div>
      </section>

      <section id="evidence" aria-labelledby="evidence-title">
        <Title id="evidence-title">Evidence in detail</Title>
        <p className="lead">The projects, research and work that the goals above refer to.</p>
        <div className="stack">{evidence.map(item => <Detail key={item.id} item={item} />)}</div>
      </section>

      <section id="certificates" aria-labelledby="certificates-title">
        <Title id="certificates-title">Online course certificates</Title>
        <p className="lead">Short courses I’ve completed on AI, machine learning, security, ethics and developer tools. The certificates are in the report’s appendix.</p>
        <ul className="grid two">{courses.map(course => <li className="card" key={course.title}><span className="small">Issued {course.issued}</span><h3>{course.title}</h3><p className="muted">{course.issuer}</p><Tags items={course.skills} /></li>)}</ul>
      </section>

      <section id="awards" aria-labelledby="awards-title">
        <Title id="awards-title">Awards</Title>
        <p className="lead">Results from 2025–2026 where the skills above were used in real products.</p>
        <ul className="grid three">{plan.recognition.map(award => <li className="card" key={award.result + award.event}>
          <span className="small">{award.project} · {award.date} · Appendix {award.ref}</span><strong>{award.result}</strong>
          {award.href ? <External href={award.href}>{award.event}</External> : <span>{award.event}</span>}
        </li>)}</ul>
      </section>

      <section id="next" aria-labelledby="next-title">
        <Title id="next-title">2027 goals</Title>
        <ol className="next">{plan.nextGoals.map(item => <li key={item.by}><span className="small accent">{item.by}</span><p>{item.goal}</p></li>)}</ol>
      </section>

      <section className="grid two closing" aria-label="Profiles and use of AI">
        <div><h4>Profiles</h4><ul className="plain">{plan.profiles.map(([label, url]) => <li key={url}><External href={url}>{label}: {url.replace('https://', '')}</External></li>)}</ul></div>
        <div><h4>Use of AI</h4><p className="muted">{plan.aiUse}</p></div>
      </section>
    </main>
    <footer className="small"><span>Tran Tuan Nghia © 2026</span><a href="#intro">Back to top <span aria-hidden="true">↑</span></a></footer>
  </>
}
