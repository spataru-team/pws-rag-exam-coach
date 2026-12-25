import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, cleanup, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { ProxyCapability } from '@/llm'

/** A promise we resolve by hand, to control when the capability probe "returns". */
function deferred<T>() {
  let resolve!: (v: T) => void
  const promise = new Promise<T>((r) => {
    resolve = r
  })
  return { promise, resolve }
}

const checkProxyCapabilityMock = vi.fn<() => Promise<ProxyCapability>>()
vi.mock('@/llm', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/llm')>()
  return { ...actual, checkProxyCapability: checkProxyCapabilityMock }
})
// Onboarding calls this in finish(); never exercised here, but stub it so the
// real IndexedDB path isn't touched.
vi.mock('@/packs', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/packs')>()
  return { ...actual, subjectDataManager: { ...actual.subjectDataManager, download: vi.fn() } }
})

const { Onboarding } = await import('./Onboarding')
const { default: i18n } = await import('@/i18n')
const { useAppStore } = await import('@/app/store')

let cap: ReturnType<typeof deferred<ProxyCapability>>

beforeEach(() => {
  cap = deferred<ProxyCapability>()
  checkProxyCapabilityMock.mockReset().mockReturnValue(cap.promise)
})
afterEach(cleanup)

const flush = () => new Promise((r) => setTimeout(r, 0))
const t = (k: string, o?: Record<string, unknown>) => i18n.t(k, o)
const next = () => fireEvent.click(screen.getByRole('button', { name: t('common.next') }))
/** The AI-provider choice lives on step 3 (behind the experts section): language → grade 9 → plan. */
function goToProviderStep() {
  next()
  fireEvent.click(screen.getByRole('button', { name: t('onboarding.gradeN', { grade: 9 }) }))
  next()
}
const pressed = (name: string) =>
  screen.getByRole('button', { name }).getAttribute('aria-pressed')

describe('Onboarding — capability-aware initial provider', () => {
  it('starts on Mock synchronously, before the probe resolves', () => {
    render(<Onboarding />)
    goToProviderStep()
    expect(pressed('Mock (offline demo)')).toBe('true')
    expect(pressed('OpenAI-compatible (cloud)')).toBe('false')
  })

  it('stays on Mock when no configured proxy is detected (npm run dev / preview)', async () => {
    render(<Onboarding />)
    goToProviderStep()
    cap.resolve({ available: false, configured: false })
    await flush()
    expect(pressed('Mock (offline demo)')).toBe('true')
    expect(pressed('OpenAI-compatible (cloud)')).toBe('false')
  })

  it('stays on Mock when the proxy route exists but is not configured', async () => {
    render(<Onboarding />)
    goToProviderStep()
    cap.resolve({ available: true, configured: false })
    await flush()
    expect(pressed('Mock (offline demo)')).toBe('true')
  })

  it('switches to the cloud proxy ONLY when a configured proxy answers', async () => {
    render(<Onboarding />)
    goToProviderStep()
    cap.resolve({ available: true, configured: true })
    await flush()
    expect(pressed('OpenAI-compatible (cloud)')).toBe('true')
    expect(pressed('Mock (offline demo)')).toBe('false')
    // cloud warning must be visible whenever Worker is selected
    expect(screen.getByText(/⚠️/)).toBeInTheDocument()
  })

  it('never overrides a provider the user picked before the probe resolved', async () => {
    const user = userEvent.setup()
    render(<Onboarding />)
    goToProviderStep()
    await user.click(screen.getByRole('button', { name: 'LM Studio (local)' }))
    expect(pressed('LM Studio (local)')).toBe('true')

    cap.resolve({ available: true, configured: true }) // would pick Worker if unguarded
    await flush()

    expect(pressed('LM Studio (local)')).toBe('true')
    expect(pressed('OpenAI-compatible (cloud)')).toBe('false')
  })
})

describe('Onboarding — 3-step wizard (grade and track)', () => {
  const completeOnboarding = vi.fn(async () => undefined)
  beforeEach(async () => {
    await i18n.changeLanguage('ru')
    completeOnboarding.mockClear()
    useAppStore.setState({ completeOnboarding })
  })

  it('shows step 1 of 3 first', () => {
    render(<Onboarding />)
    expect(screen.getByText(t('onboarding.stepOf', { step: 1, total: 3 }))).toBeInTheDocument()
  })

  it('lyceum student must pick a track; grade and track reach completeOnboarding', async () => {
    render(<Onboarding />)
    next()
    const nextBtn = screen.getByRole('button', { name: t('common.next') })
    expect(nextBtn).toBeDisabled() // no grade yet
    fireEvent.click(screen.getByRole('button', { name: t('onboarding.gradeN', { grade: 11 }) }))
    expect(nextBtn).toBeDisabled() // grade 11 needs a track
    fireEvent.click(screen.getByRole('button', { name: t('curriculumProfile.umanist') }))
    expect(nextBtn).toBeEnabled()
    next()
    fireEvent.click(screen.getByRole('button', { name: t('onboarding.finish') }))
    await waitFor(() => expect(completeOnboarding).toHaveBeenCalledTimes(1))
    expect(completeOnboarding.mock.calls[0]).toEqual([
      expect.objectContaining({ grade: 11, curriculumProfile: 'umanist' }),
    ])
  })

  it('a pack that fails to download does not block onboarding (checks work without it)', async () => {
    const { subjectDataManager } = await import('@/packs')
    vi.mocked(subjectDataManager.download).mockRejectedValueOnce(new Error('404 history-9.pack.json'))
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    render(<Onboarding />)
    goToProviderStep()
    fireEvent.click(screen.getByRole('button', { name: t('onboarding.finish') }))
    await waitFor(() => expect(completeOnboarding).toHaveBeenCalledTimes(1))
    expect(warn).toHaveBeenCalled()
    warn.mockRestore()
  })

  it('grade 9 has no track question and can go straight on', () => {
    render(<Onboarding />)
    next()
    fireEvent.click(screen.getByRole('button', { name: t('onboarding.gradeN', { grade: 9 }) }))
    expect(screen.queryByRole('button', { name: t('curriculumProfile.real') })).toBeNull()
    expect(screen.getByRole('button', { name: t('common.next') })).toBeEnabled()
  })

  it('AI provider choice sits in a collapsed experts section', () => {
    render(<Onboarding />)
    goToProviderStep()
    expect(screen.getByText(t('onboarding.advanced')).closest('details')).not.toHaveAttribute('open')
  })
})
