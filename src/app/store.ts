import { create } from 'zustand'
import type {
  CurriculumProfile,
  InterfaceLanguage,
  StudentProfile,
  SubjectId,
  ThemeMode,
} from '@/types'
import {
  profileRepo,
  newAnonymousId,
  settingsRepo,
  SETTING_KEYS,
} from '@/storage'
import { PROVIDER_PRESETS, DEFAULT_PROVIDER_ID, type LLMProviderConfig } from '@/llm'
import { applyAppearance } from '@/theme/applyAppearance'
import { setLanguage } from '@/i18n'
import { normalizeProfileForGrade } from '@/learning/trajectory'

interface AppState {
  loaded: boolean
  profile: StudentProfile | null
  providerConfig: LLMProviderConfig
  apiKey: string
  load: () => Promise<void>
  completeOnboarding: (input: OnboardingInput) => Promise<void>
  updateProfile: (patch: Partial<StudentProfile>) => Promise<void>
  setProviderConfig: (config: LLMProviderConfig) => Promise<void>
  setApiKey: (key: string) => Promise<void>
}

export interface OnboardingInput {
  interfaceLanguage: InterfaceLanguage
  theme: ThemeMode
  dyslexiaMode: boolean
  studyMode: 'year_long' | 'sprint'
  currentSubjectId: SubjectId
  examDate?: string
  /** School grade, 5–12. */
  grade?: number
  /** Grade 10+ liceu track; ignored (not stored) for grade 9 and below. */
  curriculumProfile?: CurriculumProfile
  providerConfig: LLMProviderConfig
}

export const useAppStore = create<AppState>((set, get) => ({
  loaded: false,
  profile: null,
  providerConfig: PROVIDER_PRESETS[DEFAULT_PROVIDER_ID] as LLMProviderConfig,
  apiKey: '',

  async load() {
    const profile = (await profileRepo.getCurrent()) ?? null
    const providerConfig =
      (await settingsRepo.get<LLMProviderConfig>(SETTING_KEYS.llmProviderConfig)) ??
      (PROVIDER_PRESETS[DEFAULT_PROVIDER_ID] as LLMProviderConfig)
    const apiKey = (await settingsRepo.get<string>(SETTING_KEYS.llmApiKey)) ?? ''

    if (profile) {
      applyAppearance(profile.theme, profile.dyslexiaMode)
      setLanguage(profile.interfaceLanguage)
    }
    set({ loaded: true, profile, providerConfig, apiKey })
  },

  async completeOnboarding(input) {
    const now = new Date().toISOString()
    const curriculumProfile =
      input.grade !== undefined
        ? normalizeProfileForGrade(input.grade, input.curriculumProfile)
        : input.curriculumProfile
    const profile: StudentProfile = {
      localId: newAnonymousId(),
      interfaceLanguage: input.interfaceLanguage,
      preferredLearningLanguage: 'ro',
      activeSubjects: [input.currentSubjectId],
      currentSubjectId: input.currentSubjectId,
      dyslexiaMode: input.dyslexiaMode,
      theme: input.theme,
      studyMode: input.studyMode,
      ...(input.examDate ? { examDate: input.examDate } : {}),
      ...(input.grade !== undefined ? { grade: input.grade } : {}),
      ...(curriculumProfile ? { curriculumProfile } : {}),
      createdAt: now,
      updatedAt: now,
    }
    await profileRepo.save(profile)
    await settingsRepo.set(SETTING_KEYS.llmProviderConfig, input.providerConfig)
    applyAppearance(profile.theme, profile.dyslexiaMode)
    setLanguage(profile.interfaceLanguage)
    set({ profile, providerConfig: input.providerConfig })
  },

  async updateProfile(patch) {
    const current = get().profile
    if (!current) return
    const updated = await profileRepo.update(current.localId, patch)
    if (updated) {
      applyAppearance(updated.theme, updated.dyslexiaMode)
      setLanguage(updated.interfaceLanguage)
      set({ profile: updated })
    }
  },

  async setProviderConfig(config) {
    await settingsRepo.set(SETTING_KEYS.llmProviderConfig, config)
    set({ providerConfig: config })
  },

  async setApiKey(key) {
    await settingsRepo.set(SETTING_KEYS.llmApiKey, key)
    set({ apiKey: key })
  },
}))
