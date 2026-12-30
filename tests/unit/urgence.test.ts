import { describe, it, expect } from 'vitest'
import { reponseUrgence } from '~/utils/urgence'

describe('détection des urgences avant l\'appel à l\'IA', () => {
  it('répond sans attendre avec les numéros d\'urgence', () => {
    for (const message of ['Je pense au suicide', 'j’ai envie de mourir', 'J\'ai une douleur dans la poitrine et le bras gauche', 'mon fils ne respire plus', 'Elle a perdu connaissance', 'je veux me faire du mal', 'douleur thoracique violente']) {
      expect(reponseUrgence(message), message).toMatch(/le 15/)
    }
    expect(reponseUrgence('je veux en finir avec la vie')).toMatch(/3114/)
  })

  it('laisse passer les demandes ordinaires', () => {
    for (const message of ['Je dors mal', 'Comment soulager mon stress ?', 'J\'ai mal au dos depuis une semaine', 'Je veux en finir avec mes insomnies', 'La respiration aide-t-elle contre l\'anxiété ?']) {
      expect(reponseUrgence(message), message).toBeNull()
    }
  })
})
