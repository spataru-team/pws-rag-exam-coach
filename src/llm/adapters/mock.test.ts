import { describe, expect, it } from 'vitest'
import { MockAdapter } from './mock'

const ask = (system: string, user: string) =>
  new MockAdapter().chat({ messages: [{ role: 'system', content: system }, { role: 'user', content: user }] } as never)

describe('MockAdapter language', () => {
  it('answers in the language the prompt asks for', async () => {
    expect((await ask('- Write your explanation in English unless…', 'Q?')).content).toMatch(/^The local materials/)
    expect((await ask('- Write your explanation in Romanian unless…', 'Q?')).content).toMatch(/^Materialele locale/)
    expect((await ask('', 'Q?')).content).toMatch(/^Локальные материалы/)
  })
  it('cites the grounded chunks', async () => {
    const r = await ask('- Write your explanation in English unless…', 'CONTEXT [#c1] text [#c2]')
    expect(r.content).toContain('Sources: [#c1] [#c2]')
  })
})
