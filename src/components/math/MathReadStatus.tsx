import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { QuickItem, QuickResponse } from '@/types'
import { readStatus, type ReadStatus } from '@/learning/math/read'

const PAUSE_MS = 900

/**
 * Says, after a pause in typing, whether the formula can be read and how many roots it lists.
 * Never says whether the answer is right.
 */
export function MathReadStatus({ item, response }: { item: QuickItem; response: QuickResponse }) {
  const { t } = useTranslation()
  const [shown, setShown] = useState<{ response: QuickResponse; status: ReadStatus | undefined }>()
  useEffect(() => {
    const timer = setTimeout(() => setShown({ response, status: readStatus(item, response) }), PAUSE_MS)
    return () => clearTimeout(timer)
  }, [item, response])

  const status = shown && shown.response === response ? shown.status : undefined
  let text = ''
  if (status?.unreadable !== undefined) text = status.unreadable > 0 ? t('check.readLineFail', { step: status.unreadable }) : t('check.readFail')
  else if (status?.roots !== undefined) text = t('check.readRoots', { n: status.roots })
  return <p className="muted" aria-live="polite" data-read-status style={{ margin: '0.2rem 0', minHeight: '1.4em' }}>{text}</p>
}
