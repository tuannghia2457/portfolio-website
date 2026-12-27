import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { anchors, evidence } from '../coursework/evidence.js'
import { learningPlan } from '../coursework/learning-plan.js'
import { achievements, profile, timeline, work } from '../src/content.js'

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8')
const sectionIds = [...read('src/App.jsx').matchAll(/ id="([^"]+)"/g)].map(match => match[1])
const ids = new Set([...sectionIds, ...work.map(item => item.id), ...achievements.map(item => item.id)])

test('the CV and every certificate link point at files that exist', () => {
  const hrefs = [profile.cvUrl, ...JSON.stringify([achievements, timeline, learningPlan, evidence]).match(/\/images\/[^"]+/g)]
  assert.ok(hrefs.length > 20)
  for (const href of hrefs) assert.ok(existsSync(new URL(`../public${href}`, import.meta.url)), href)
})

test('links from old addresses land on a real homepage anchor', () => {
  const targets = JSON.parse(read('vercel.json')).redirects.map(item => item.destination)
  for (const target of targets) if (target.includes('#')) assert.ok(ids.has(target.split('#')[1]), target)
})

test('every evidence link inside the coursework web lands on a section of that web', () => {
  const targets = learningPlan.goals.flatMap(goal => goal.evidence).filter(item => item.to).map(item => anchors[item.to])
  const sections = new Set([...evidence.map(item => `#${item.id}`), '#certificates'])
  assert.ok(targets.length >= 9)
  for (const target of targets) assert.ok(sections.has(target), String(target))
})

test('text colors keep at least 4.5:1 contrast in light and dark', () => {
  const luminance = hex => hex.match(/\w\w/g).map(v => parseInt(v, 16) / 255).map(v => v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4).reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i], 0)
  const modes = [...read('src/styles.css').matchAll(/:root \{([^}]+)\}/g)].map(match => Object.fromEntries([...match[1].matchAll(/--(\w+): #(\w{6})/g)].map(token => token.slice(1))))
  assert.equal(modes.length, 2)
  for (const mode of modes) for (const name of ['ink', 'soft', 'accent']) {
    const [high, low] = [luminance(mode[name]), luminance(mode.paper)].sort((a, b) => b - a)
    assert.ok((high + 0.05) / (low + 0.05) >= 4.5, name)
  }
})
