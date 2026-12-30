// Consentement explicite avant l'usage de l'assistant (RGPD, art. 9) : les messages peuvent révéler des informations de santé
// et sont transmis à Google (Gemini). La version change si le texte accepté change : l'accord est alors redemandé.
export const CHAT_CONSENT_VERSION = '2026-12-30'
export const CHAT_CONSENT_KEY = 'leya_chat_consent'

export const hasChatConsent = (value: unknown): boolean => value === CHAT_CONSENT_VERSION
