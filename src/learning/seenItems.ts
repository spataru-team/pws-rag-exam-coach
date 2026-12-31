/**
 * Items each learner has already answered in a check, on this device only. A repeated check asks the
 * unseen ones first and gives new numbers to the mathematics items seen before. Losing the list
 * (private window, full storage) only means that a repeat looks like a first try.
 */
const PREFIX = 'pws-seen-items:'

export function seenItems(profileId: string): Set<string> {
  try {
    const raw: unknown = JSON.parse(localStorage.getItem(PREFIX + profileId) ?? '[]')
    return new Set(Array.isArray(raw) ? raw.filter((x): x is string => typeof x === 'string') : [])
  } catch {
    return new Set()
  }
}

export function markSeen(profileId: string, itemIds: string[]): void {
  try {
    localStorage.setItem(PREFIX + profileId, JSON.stringify([...new Set([...seenItems(profileId), ...itemIds])]))
  } catch {
    // Storage is unavailable: nothing to remember.
  }
}

/** Part of the data reset in Settings. */
export function clearSeenItems(): void {
  try {
    for (const key of Object.keys(localStorage)) if (key.startsWith(PREFIX)) localStorage.removeItem(key)
  } catch {
    // Nothing stored.
  }
}
