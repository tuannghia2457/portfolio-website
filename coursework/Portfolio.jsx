import { useEffect } from 'react'
import { anchors, courses, evidence } from './evidence.js'
import { learningPlan as plan } from './learning-plan.js'
import { scrollToHash } from '../src/scroll-to-hash.js'

function Source({ item }) {
  const meta = [item.date, item.ref && `Appendix ${item.ref}`].filter(Boolean).join(', ')
  const href = item.href ?? anchors[item.to]
  return <li>{href ? <a href={href}>{item.text}</a> : item.text}{meta && <span className="aside"> ({meta})</span>}</li>
}
const Bullets = ({ items }) => <ul className="bullets">{items.map(item => <li key={item}>{item}</li>)}</ul>
const Note = ({ items }) => <ul className="note">{items.map(item => <li key={item}>{item}</li>)}</ul>

function Goal({ goal, number }) {
  return <article id={goal.id} className="entry grid">
    <Note items={[`Goal ${number}`, goal.kind, `${goal.hours} hours planned`, `SFIA level ${goal.sfia[0]} to ${goal.sfia[1]}`]} />
    <div>
      <h3>{goal.title}</h3>
      <h4>Planned (A1)</h4><p>{goal.planned}</p>
      <h4>What I did</h4><Bullets items={goal.did} />
      <h4>Evidence</h4><ul className="bullets">{goal.evidence.map(item => <Source key={item.text} item={item} />)}</ul>
      {goal.gap && <><h4>Changed from plan</h4><p>{goal.gap}</p></>}
    </div>
  </article>
}

function Detail({ item }) {
  return <article id={item.id} className="entry grid">
    <Note items={[item.kind, ...item.facts.map(([, value]) => value)]} />
    <div>
      <h3>{item.title}</h3>
      <p>{item.summary}</p>
      {item.link && <p><a href={item.link.href}>{item.link.text}</a></p>}
      {item.photo && <figure><img src={item.photo.src} alt={item.photo.alt} width="960" height="640" loading="lazy" /><figcaption className="aside">{item.photo.caption}</figcaption></figure>}
      {item.approach && <><h4>{item.approachTitle ?? 'Technical approach'}</h4><p>{item.approach}</p></>}
      <h4>{item.listTitle}</h4><Bullets items={item.list} />
      <h4>Technologies and fields</h4><p>{item.tags.join(', ')}</p>
      {item.result && <><h4>{item.resultTitle ?? 'Results'}</h4><p>{item.result}</p></>}
      {item.certificates && <><h4>Certificates</h4><ul className="certificates">{item.certificates.map(entry => <li key={entry.type}>
        <a href={entry.href}><img src={entry.src} alt="" width="720" height="509" loading="lazy" />{entry.title}</a>
        <span className="detail">{entry.type}</span>
      </li>)}</ul></>}
    </div>
  </article>
}

export default function Portfolio() {
  useEffect(scrollToHash, [])

  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="site-header">
      <div className="page grid">
        <a className="home" href="#top">43030 portfolio</a>
        <nav aria-label="Sections"><ul className="links">
          <li><a href="#goals">Goals</a></li>
          <li><a href="#evidence">Evidence</a></li>
          <li><a href="#awards">Achievements</a></li>
          <li><a href="#next">2027</a></li>
        </ul></nav>
      </div>
    </header>

    <main id="main" className="page home-page" tabIndex={-1}>
      <section id="top" className="intro grid" aria-labelledby="page-title">
        <img className="portrait" src="/images/portrait.jpg" alt="Nghia in a UTS polo shirt" width="480" height="600" fetchpriority="high" />
        <div>
          <h1 id="page-title">Professional learning portfolio</h1>
          <p className="subtitle">Assessment 3, 43030 Professional Practice in Computing. {plan.session}.</p>
          <p>{plan.intro}</p>
          <p>{plan.whyHere}</p>
          <dl>
            {plan.stats.map(stat => <div key={stat.label}><dt>{stat.label}</dt><dd>{stat.value}</dd></div>)}
            {plan.pathway.map(step => <div key={step.label}><dt>{step.label}</dt><dd>{step.role}, {step.org}</dd></div>)}
          </dl>
        </div>
      </section>

      <section id="goals" aria-labelledby="goals-title">
        <h2 id="goals-title">Goals and evidence</h2>
        {plan.goals.map((goal, i) => <Goal key={goal.id} goal={goal} number={i + 1} />)}
      </section>

      <section id="evidence" aria-labelledby="evidence-title">
        <h2 id="evidence-title">Projects, research and work in detail</h2>
        {evidence.map(item => <Detail key={item.id} item={item} />)}
      </section>

      <section id="certificates" aria-labelledby="certificates-title">
        <h2 id="certificates-title">Online course certificates</h2>
        <ul className="rows">{courses.map(course => <li key={course.title} className="grid">
          <span className="note">{course.issued}</span>
          <div><h3>{course.title}</h3><p>{course.issuer}</p><p className="detail">{course.skills.join(', ')}</p></div>
        </li>)}</ul>
      </section>

      <section id="awards" aria-labelledby="awards-title">
        <h2 id="awards-title">Achievements</h2>
        <ul className="rows tight">{plan.recognition.map(award => <li key={award.result + award.event} className="grid">
          <strong>{award.result}</strong>
          <p>{award.href ? <a href={award.href}>{award.event}</a> : award.event}<span className="detail">{[award.project, award.date, award.ref && `Appendix ${award.ref}`].filter(Boolean).join(', ')}</span></p>
        </li>)}</ul>
      </section>

      <section id="next" aria-labelledby="next-title">
        <h2 id="next-title">2027 goals</h2>
        <ol className="rows tight">{plan.nextGoals.map(item => <li key={item.by} className="grid"><span className="note">{item.by}</span><p>{item.goal}</p></li>)}</ol>
      </section>
    </main>

    <footer className="page">
      <div className="grid"><div>
        <h2>Profiles and use of AI</h2>
        <ul className="links profiles">{plan.profiles.map(([label, url]) => <li key={url}><a href={url}>{label}</a></li>)}</ul>
        <p>{plan.aiUse}</p>
      </div></div>
    </footer>
  </>
}
