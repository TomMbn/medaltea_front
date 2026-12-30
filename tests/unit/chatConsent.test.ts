import { describe, it, expect } from 'vitest'
import { CHAT_CONSENT_VERSION, hasChatConsent } from '~/utils/chatConsent'

describe('consentement à l\'assistant', () => {
  it('accepte uniquement la version en cours du texte', () => {
    expect(hasChatConsent(CHAT_CONSENT_VERSION)).toBe(true)
    for (const value of [undefined, null, true, '', 'oui', '2020-01-01']) expect(hasChatConsent(value)).toBe(false)
  })
})
