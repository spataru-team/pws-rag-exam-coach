import type { ChatRequest, ChatResponse, LLMAdapter, LLMProviderConfig } from '../types'
import { PROVIDER_PRESETS } from '../presets'

const CITATION_RE = /\[#([^\]]+)\]/g

/**
 * Offline, deterministic adapter for demos, tests and the "no LLM" path.
 * It does not invent content: it reflects the grounded context it was given,
 * cites the chunk ids embedded as `[#chunkId]`, and refuses when none are
 * present — mirroring the grounding contract real providers must follow.
 */
export class MockAdapter implements LLMAdapter {
  readonly config: LLMProviderConfig
  constructor(config: LLMProviderConfig = PROVIDER_PRESETS.mock as LLMProviderConfig) {
    this.config = config
  }

  async chat(request: ChatRequest): Promise<ChatResponse> {
    const start = Date.now()
    const userMsg = [...request.messages].reverse().find((m) => m.role === 'user')
    // Scan ONLY the user message (which holds the retrieved CONTEXT block with
    // real [#id] markers). The system prompt contains a literal "[#id]" example
    // that must not be mistaken for a real citation.
    const context = userMsg?.content ?? ''

    const chunkIds = Array.from(context.matchAll(CITATION_RE), (m) => m[1]).filter(
      (id): id is string => Boolean(id),
    )
    // Answer in the language the prompt asks for ("Write your explanation in English…"); Russian otherwise.
    const system = request.messages.filter((m) => m.role === 'system').map((m) => m.content).join('\n')
    const lang = /explanation in English/.test(system) ? 'en' : /explanation in Romanian/.test(system) ? 'ro' : 'ru'
    const content =
      chunkIds.length === 0 ? TEXT[lang].refuse : buildGroundedAnswer(userMsg?.content ?? '', chunkIds, lang)

    return {
      content,
      usage: {
        tokensIn: estimateTokens(context),
        tokensOut: estimateTokens(content),
      },
      latencyMs: Date.now() - start,
      provider: this.config.id,
      model: this.config.model,
    }
  }
}

type MockLang = 'ru' | 'en' | 'ro'

const TEXT: Record<MockLang, { refuse: string; intro: string; about: (q: string) => string; general: string; hint: string; sources: string }> = {
  ru: {
    refuse: 'Локальные материалы не содержат достаточно информации, чтобы ответить на этот вопрос. Попробуйте переформулировать или выбрать другую тему.',
    intro: 'Опираясь на материалы из локальной базы:',
    about: (q) => `по вопросу «${q}» источники описывают ключевые правила и примеры.`,
    general: 'источники описывают ключевые правила и примеры по теме.',
    hint: 'Подсказка: сначала вспомните правило, затем проверьте ответ примером.',
    sources: 'Источники',
  },
  en: {
    refuse: 'The local materials do not contain enough information to answer this question. Try rephrasing it or choosing another topic.',
    intro: 'Based on the materials in the local library:',
    about: (q) => `on "${q}" the sources describe the key rules and examples.`,
    general: 'the sources describe the key rules and examples of the topic.',
    hint: 'Tip: first recall the rule, then check your answer with an example.',
    sources: 'Sources',
  },
  ro: {
    refuse: 'Materialele locale nu conțin suficiente informații pentru a răspunde la această întrebare. Reformulați întrebarea sau alegeți altă temă.',
    intro: 'Pe baza materialelor din biblioteca locală:',
    about: (q) => `despre „${q}” sursele descriu regulile și exemplele principale.`,
    general: 'sursele descriu regulile și exemplele principale ale temei.',
    hint: 'Sfat: amintiți-vă mai întâi regula, apoi verificați răspunsul cu un exemplu.',
    sources: 'Surse',
  },
}

function buildGroundedAnswer(question: string, chunkIds: string[], lang: MockLang): string {
  const cites = chunkIds.map((id) => `[#${id}]`).join(' ')
  const focus = question.trim().slice(0, 160)
  const tx = TEXT[lang]
  return [tx.intro, focus ? tx.about(focus) : tx.general, '', tx.hint, '', `${tx.sources}: ${cites}`].join('\n')
}

function estimateTokens(text: string): number {
  return Math.max(1, Math.round(text.length / 4))
}
