import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { CurriculumProfile, InterfaceLanguage, StudyMode, SubjectId, ThemeMode } from '@/types'
import { listSubjects } from '@/data/subjectRegistry'
import {
  PROVIDER_PRESETS,
  isCloudProvider,
  checkProxyCapability,
  pickInitialProviderId,
  type LLMProviderConfig,
} from '@/llm'
import { subjectDataManager } from '@/packs'
import { applyAppearance } from '@/theme/applyAppearance'
import { setLanguage, SUPPORTED_LANGUAGES } from '@/i18n'
import { localize } from '@/i18n/localize'
import { useAppStore } from '@/app/store'
import { FIRST_LYCEUM_GRADE } from '@/learning/trajectory'

// Mock first — it is the zero-setup default for `npm run dev` / `npm run preview`
// and needs no running server or key.
const PROVIDER_ORDER = ['mock', 'worker', 'ollama', 'lmstudio', 'openvino', 'openai', 'openrouter']

const GRADES = [7, 8, 9, 10, 11, 12]
const TOTAL_STEPS = 3

export function Onboarding() {
  const { t } = useTranslation()
  const completeOnboarding = useAppStore((s) => s.completeOnboarding)

  const [language, setLang] = useState<InterfaceLanguage>('ru')
  const [theme, setTheme] = useState<ThemeMode>('light')
  const [dyslexia, setDyslexia] = useState(false)
  const [studyMode, setStudyMode] = useState<StudyMode>('sprint')
  const [subjectId, setSubjectId] = useState<SubjectId>('romanian')
  const [curriculumProfile, setCurriculumProfile] = useState<CurriculumProfile | ''>('')
  // Start synchronously on the offline Mock provider — the only one guaranteed
  // to work under the documented `npm run dev` / `npm run preview`. An async
  // capability probe (below) may upgrade this to the cloud proxy, but ONLY on a
  // deployed / `cf:dev` build where a configured `/api/v1` actually answers.
  const [providerId, setProviderId] = useState<string>('mock')
  // Once the user picks a provider by hand, the probe must never override it.
  const providerTouched = useRef(false)
  const [examDate, setExamDate] = useState('')
  const [busy, setBusy] = useState(false)
  const [step, setStep] = useState(1)
  const [grade, setGrade] = useState<number | null>(null)

  const isLyceum = grade !== null && grade >= FIRST_LYCEUM_GRADE
  // Step 2 is complete once a grade is chosen and, from grade 10, a track too.
  const aboutYouDone = grade !== null && (!isLyceum || curriculumProfile !== '')

  const subjects = listSubjects()
  const provider = PROVIDER_PRESETS[providerId] as LLMProviderConfig

  useEffect(() => {
    let cancelled = false
    void checkProxyCapability().then((cap) => {
      if (cancelled || providerTouched.current) return
      // Never downgrades a manual choice; only lifts the initial Mock to Worker
      // when a configured same-origin proxy is present.
      setProviderId((current) => (current === 'mock' ? pickInitialProviderId(cap) : current))
    })
    return () => {
      cancelled = true
    }
  }, [])

  function selectProvider(id: string) {
    providerTouched.current = true
    setProviderId(id)
  }

  function applyLang(l: InterfaceLanguage) {
    setLang(l)
    setLanguage(l)
  }
  function applyTheme(next: ThemeMode) {
    setTheme(next)
    applyAppearance(next, dyslexia)
  }
  function applyDyslexia(next: boolean) {
    setDyslexia(next)
    applyAppearance(theme, next)
  }

  async function finish() {
    setBusy(true)
    try {
      // The textbook pack only feeds the AI assistant's search; checks, maps, math and module
      // tests work without it. A missing or unreachable pack must not trap the student here:
      // it can be downloaded later in Settings.
      try {
        await subjectDataManager.download(subjectId, grade ?? undefined, language)
      } catch (err) {
        console.warn(`Textbook pack for ${subjectId} not downloaded; continuing without it`, err)
      }
      await completeOnboarding({
        interfaceLanguage: language,
        theme,
        dyslexiaMode: dyslexia,
        studyMode,
        currentSubjectId: subjectId,
        ...(examDate ? { examDate } : {}),
        ...(grade !== null ? { grade } : {}),
        ...(isLyceum && curriculumProfile ? { curriculumProfile } : {}),
        providerConfig: provider,
      })
    } finally {
      setBusy(false)
    }
  }

  const toggle = (active: boolean) => ({ 'aria-pressed': active, className: active ? 'primary' : '' })

  return (
    <div style={{ maxWidth: 720, margin: '0 auto', padding: '2rem 1rem' }}>
      <h1>{t('onboarding.title')}</h1>
      <p className="muted">{t('onboarding.intro')}</p>
      <p className="muted" aria-live="polite">{t('onboarding.stepOf', { step, total: TOTAL_STEPS })}</p>

      {step === 1 && (
        <section className="card" style={{ marginBottom: '1rem' }}>
          <h2>{t('onboarding.stepLanguage')}</h2>
          <div className="row">
            {SUPPORTED_LANGUAGES.map((l) => (
              <button key={l} type="button" {...toggle(language === l)} onClick={() => applyLang(l)}>
                {t(`language.${l}`)}
              </button>
            ))}
          </div>
          <details style={{ marginTop: '1rem' }}>
            <summary>{t('onboarding.appearance')}</summary>
            <div className="row" style={{ marginTop: '0.6rem' }}>
              <button type="button" {...toggle(theme === 'light')} onClick={() => applyTheme('light')}>{t('theme.light')}</button>
              <button type="button" {...toggle(theme === 'dark')} onClick={() => applyTheme('dark')}>{t('theme.dark')}</button>
              <button type="button" {...toggle(dyslexia)} onClick={() => applyDyslexia(!dyslexia)}>{t('dyslexia.label')}</button>
            </div>
            <p className="muted">{t('dyslexia.hint')}</p>
          </details>
        </section>
      )}

      {step === 2 && (
        <section className="card" style={{ marginBottom: '1rem' }}>
          <h2>{t('onboarding.grade')}</h2>
          <div className="row">
            {GRADES.map((g) => (
              <button key={g} type="button" {...toggle(grade === g)} onClick={() => setGrade(g)}>
                {t('onboarding.gradeN', { grade: g })}
              </button>
            ))}
          </div>

          {isLyceum && (
            <>
              <h2 style={{ marginTop: '1.2rem' }}>{t('curriculumProfile.label')}</h2>
              <p className="muted">{t('curriculumProfile.hint')}</p>
              <div className="row">
                {(['real', 'umanist'] as CurriculumProfile[]).map((p) => (
                  <button key={p} type="button" {...toggle(curriculumProfile === p)} onClick={() => setCurriculumProfile(p)}>
                    {t(`curriculumProfile.${p}`)}
                  </button>
                ))}
              </div>
              {curriculumProfile === '' && <p className="muted">{t('onboarding.profileRequired')}</p>}
            </>
          )}

          <h2 style={{ marginTop: '1.2rem' }}>{t('onboarding.chooseSubject')}</h2>
          <div className="grid cols-2">
            {subjects.map((s) => (
              <button
                key={s.id}
                type="button"
                {...toggle(subjectId === s.id)}
                disabled={!s.enabled}
                onClick={() => setSubjectId(s.id)}
                style={{ textAlign: 'left' }}
              >
                {localize(s.interfaceTitleByLanguage, language)}
                {!s.enabled && <span className="muted"> · {t('common.comingSoon')}</span>}
              </button>
            ))}
          </div>
        </section>
      )}

      {step === 3 && (
        <section className="card" style={{ marginBottom: '1rem' }}>
          <h2>{t('studyMode.label')}</h2>
          <div className="row">
            {(['year_long', 'sprint'] as StudyMode[]).map((m) => (
              <button key={m} type="button" {...toggle(studyMode === m)} onClick={() => setStudyMode(m)}>
                {t(`studyMode.${m}`)}
              </button>
            ))}
          </div>
          {studyMode === 'sprint' && (
            <p style={{ marginTop: '0.6rem' }}>
              <label htmlFor="exam-date">{t('onboarding.examDate')}</label>
              <input id="exam-date" type="date" value={examDate} onChange={(e) => setExamDate(e.target.value)} />
            </p>
          )}

          <details style={{ marginTop: '1rem' }}>
            <summary>{t('onboarding.advanced')}</summary>
            <p className="muted">{t('onboarding.aiModeHint')}</p>
            <div className="grid cols-2">
              {PROVIDER_ORDER.map((id) => {
                const p = PROVIDER_PRESETS[id] as LLMProviderConfig
                return (
                  <button key={id} type="button" {...toggle(providerId === id)} onClick={() => selectProvider(id)} style={{ textAlign: 'left' }}>
                    {p.name}
                  </button>
                )
              })}
            </div>
          </details>
          {isCloudProvider(provider) && <p className="warning" style={{ marginTop: '0.7rem' }}>⚠️ {t('llm.cloudWarning')}</p>}
        </section>
      )}

      <div className="row">
        {step > 1 && (
          <button type="button" onClick={() => setStep((n) => n - 1)} disabled={busy}>
            {t('common.back')}
          </button>
        )}
        {step < TOTAL_STEPS ? (
          <button type="button" className="primary" onClick={() => setStep((n) => n + 1)} disabled={step === 2 && !aboutYouDone}>
            {t('common.next')}
          </button>
        ) : (
          <button type="button" className="primary" disabled={busy} onClick={() => void finish()} style={{ fontSize: '1.1rem', padding: '0.8rem 1.4rem' }}>
            {busy ? t('common.loading') : t('onboarding.finish')}
          </button>
        )}
      </div>
    </div>
  )
}
