import { describe, it, expect, vi } from 'vitest'
import { creerCompteur } from '../../server/utils/quota'

const memoire = () => {
    const m = new Map<string, number>()
    return { getItem: async (k: string) => m.get(k), setItem: async (k: string, v: number) => void m.set(k, v) }
}
const env = { KV_REST_API_URL: 'https://redis.example', KV_REST_API_TOKEN: 'secret' }

describe('compteur de l’assistant', () => {
    it('sans base configurée, compte en mémoire et sait rendre un message', async () => {
        const envoyer = vi.fn()
        const c = creerCompteur({}, envoyer, memoire())
        expect(await c.ajouter('k', 1)).toBe(1)
        expect(await c.ajouter('k', 1)).toBe(2)
        expect(await c.ajouter('k', -1)).toBe(1)
        expect(envoyer).not.toHaveBeenCalled()
    })

    it('avec une base, deux instances partagent le même total', async () => {
        const base = new Map<string, number>()
        const envoyer = vi.fn(async (_url: string, o: { body: string[][] }) => {
            const [, cle, pas] = o.body[0]!
            base.set(cle!, (base.get(cle!) ?? 0) + Number(pas))
            return [{ result: base.get(cle!) }, { result: 1 }]
        })
        const premiere = creerCompteur(env, envoyer, memoire())
        const seconde = creerCompteur(env, envoyer, memoire())
        await premiere.ajouter('usage:jour:42', 1)
        expect(await seconde.ajouter('usage:jour:42', 1)).toBe(2)
        // Rien en clair, et la clé expire
        expect([...base.keys()][0]).not.toContain('42')
        expect(envoyer.mock.calls[0]![1].body[1]![0]).toBe('EXPIRE')
    })

    it('base injoignable : repli sur la mémoire', async () => {
        vi.spyOn(console, 'error').mockImplementation(() => {})
        const c = creerCompteur(env, vi.fn().mockRejectedValue(new Error('panne')), memoire())
        expect(await c.ajouter('k', 1)).toBe(1)
    })
})
