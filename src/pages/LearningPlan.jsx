import { learningPlan as plan } from '../learning-plan'
import './learning-plan.css'

document.title = '43030 professional learning portfolio, Nghia Tran'

function Evidence({ item }) {
  const meta = [item.date, item.ref && `Appendix ${item.ref}`].filter(Boolean).join(', ')
  return <li>{item.href ? <a href={item.href}>{item.text}</a> : item.text}{meta && <span className="detail"> ({meta})</span>}</li>
}

export default function LearningPlanPage() {
  return <main id="main" className="page coursework">
    <p><a href="/">Nghia Tran</a></p>
    <h1>Professional learning portfolio</h1>
    <p className="detail">Assessment 3, 43030 Professional Practice in Computing. {plan.session}.</p>
    <p>{plan.intro}</p>
    <p>{plan.whyHere}</p>
    <dl>
      {plan.stats.map(stat => <div key={stat.label}><dt>{stat.label}</dt><dd>{stat.value}</dd></div>)}
      {plan.pathway.map(step => <div key={step.label}><dt>{step.label}</dt><dd>{step.role}, {step.org}</dd></div>)}
    </dl>

    {plan.goals.map((goal, index) => <section id={goal.id} className="goal" key={goal.id} aria-labelledby={`${goal.id}-title`}>
      <h2 id={`${goal.id}-title`}>Goal {index + 1}: {goal.title}</h2>
      <p className="detail">{goal.kind}. {goal.hours} hours planned. SFIA level {goal.sfia[0]} to {goal.sfia[1]}.</p>
      <h3>Planned (A1)</h3><p>{goal.planned}</p>
      <h3>What I did</h3><ul className="bullets">{goal.did.map(line => <li key={line}>{line}</li>)}</ul>
      <h3>Evidence</h3><ul className="bullets">{goal.evidence.map(item => <Evidence key={item.text} item={item} />)}</ul>
      {goal.gap && <><h3>Changed from plan</h3><p>{goal.gap}</p></>}
    </section>)}

    <section id="awards" aria-labelledby="awards-title">
      <h2 id="awards-title">Awards</h2>
      <p>Results from 2025–2026 where the skills above were used in real products.</p>
      <ul className="bullets">{plan.recognition.map(award => <Evidence key={award.result + award.event} item={{ ...award, text: `${award.result}, ${award.event} (${award.project})` }} />)}</ul>
    </section>
    <section id="next" aria-labelledby="next-title">
      <h2 id="next-title">2027 goals</h2>
      <ol className="bullets">{plan.nextGoals.map(item => <li key={item.by}><strong>{item.by}.</strong> {item.goal}</li>)}</ol>
    </section>
    <section aria-labelledby="profiles-title">
      <h2 id="profiles-title">Profiles</h2>
      <ul className="bullets">{plan.profiles.map(([label, url]) => <li key={url}>{label}: <a href={url}>{url.replace('https://', '')}</a></li>)}</ul>
    </section>
    <section aria-labelledby="ai-title"><h2 id="ai-title">Use of AI</h2><p>{plan.aiUse}</p></section>
  </main>
}
