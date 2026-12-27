import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { achievements, timeline, work } from '../src/content.js'
import { learningPlan } from '../src/learning-plan.js'

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8')
const sectionIds = [...read('src/App.jsx').matchAll(/ id="([^"]+)"/g)].map(match => match[1])
const ids = new Set([...sectionIds, ...work.map(item => item.id), ...achievements.map(item => item.id)])

test('certificate links point at files that exist', () => {
  const hrefs = JSON.stringify([achievements, timeline, learningPlan]).match(/\/images\/[^"]+/g)
  assert.ok(hrefs.length > 8)
  for (const href of hrefs) assert.ok(existsSync(new URL(`../public${href}`, import.meta.url)), href)
})

test('links from old addresses and the coursework page land on a real anchor', () => {
  const targets = [...JSON.parse(read('vercel.json')).redirects.map(item => item.destination), ...JSON.stringify(learningPlan).match(/\/#[a-z0-9-]+/g)]
  for (const target of targets) if (target.includes('#')) assert.ok(ids.has(target.split('#')[1]), target)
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
