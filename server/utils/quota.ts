import { createHmac } from 'node:crypto'

// Compteurs de l'assistant. Sur Vercel, plusieurs instances du serveur tournent sans partager leur mémoire :
// la limite quotidienne doit donc être tenue dans une base commune (Redis, interrogé en HTTPS).
// Sans base configurée (développement), le compteur reste en mémoire.

export interface MemoireCompteurs {
    getItem: (key: string) => Promise<unknown>
    setItem: (key: string, value: number) => Promise<unknown>
}

type Envoyer = (url: string, options: { method: 'POST'; headers: Record<string, string>; body: string[][]; timeout: number }) => Promise<any>

// Un peu plus d'un jour : la clé porte la date, elle ne sert plus ensuite
const DUREE_S = 90_000

export function creerCompteur(env: Record<string, string | undefined>, envoyer: Envoyer, memoire: MemoireCompteurs) {
    const url = env.KV_REST_API_URL || env.UPSTASH_REDIS_REST_URL
    const token = env.KV_REST_API_TOKEN || env.UPSTASH_REDIS_REST_TOKEN

    async function ajouter(cle: string, pas: 1 | -1): Promise<number> {
        if (url && token) {
            // Ni identifiant ni adresse IP en clair dans la base
            const empreinte = `leya:${createHmac('sha256', token).update(cle).digest('hex').slice(0, 32)}`
            try {
                const reponse = await envoyer(`${url}/multi-exec`, {
                    method: 'POST',
                    headers: { Authorization: `Bearer ${token}` },
                    body: [['INCRBY', empreinte, String(pas)], ['EXPIRE', empreinte, String(DUREE_S)]],
                    timeout: 3000,
                })
                const total = reponse?.[0]?.result
                if (typeof total === 'number') return total
                throw new Error('réponse inattendue')
            } catch (error: any) {
                // Base injoignable : l'assistant reste disponible, avec le compteur de l'instance
                console.error('Compteur partagé indisponible:', error?.message || error)
            }
        }
        const total = (Number(await memoire.getItem(cle)) || 0) + pas
        await memoire.setItem(cle, total)
        return total
    }

    return { ajouter }
}
