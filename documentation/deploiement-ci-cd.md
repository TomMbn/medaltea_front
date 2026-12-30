# Déploiement, intégration continue et exploitation

## Chaîne de livraison

```mermaid
flowchart LR
  DEV["Poste de développement\nnpm run dev"] -->|"git push develop"| GH["GitHub\nbranche develop"]
  GH --> CI1["GitHub Actions\ntests unitaires + build + tests de bout en bout"]
  GH -->|"demande de fusion, contrôles obligatoires"| MAIN["GitHub\nbranche main"]
  MAIN --> CI2["GitHub Actions\nmêmes contrôles"]
  MAIN -->|"déploiement automatique"| VERCEL["Vercel\nconstruction + mise en production"]
  VERCEL --> PROD["https://leya-sante.fr"]
  PROD -->|"mesure d'audience, rapports CSP"| OBS["Umami, journaux Vercel"]
```

| Étape | Outil | Détail |
|---|---|---|
| Développement | Nuxt en mode développement | Rechargement à chaud ; faux serveur local (non versionné) pour tester sans comptes réels |
| Contrôle automatique | GitHub Actions (`.github/workflows/ci.yml`) | À chaque push sur `main` ou `develop` et chaque demande de fusion : lint et types, `vitest` (164 tests), construction (`npm run build`), Playwright sur le site construit (112 tests, dont accessibilité). Rapports conservés 14 jours |
| Mise en production | Vercel (liaison Git) | Chaque push sur `main` déclenche une construction puis une mise en ligne ; chaque branche a aussi une adresse d'aperçu |
| Retour arrière | Vercel | Une version précédente peut être remise en production en un clic (« Promote to Production »), sans reconstruire |
| Secrets | Variables d'environnement Vercel | Clé Gemini, adresse de l'API, clé publique Turnstile, réglages Umami ; rien n'est versionné (`.env` ignoré) |

La branche `main` est protégée depuis le 30/12/2026 : une demande de fusion n'est acceptée que si les contrôles « Lint et types », « Tests unitaires » et « Tests de bout en bout » réussissent, administrateurs compris. Vercel ne déploie donc que du code vérifié.

## Environnements

| Environnement | Hébergement | Données |
|---|---|---|
| Local | Poste du développeur | API de production en lecture par défaut (`NUXT_API_BASE` permet de viser un autre serveur) |
| Intégration continue | Machine GitHub éphémère | Site construit lancé sur le port 3100 ; interroge l'API de production en lecture |
| Production | Vercel (site) + serveur dédié en France (API et base) | Données réelles |

## En-têtes et sécurité de déploiement

Posés par `nuxt.config.ts` (`routeRules`) : `Strict-Transport-Security` (Vercel), `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY` (`SAMEORIGIN` pour l'aperçu de la fiche), `Referrer-Policy`, `Permissions-Policy` (géolocalisation limitée au site), `Cross-Origin-Opener-Policy`, **CSP bloquante en production** (en « rapport seul » sous le serveur de développement ; violations aussi envoyées à `/api/csp-report`). La politique n'autorise que le site lui-même, Cloudflare Turnstile (anti-robot) et les images en HTTPS (tuiles de carte, photos) ; objets, cadres externes et formulaires vers l'extérieur sont refusés. Limite connue : `script-src` garde `'unsafe-inline'` (script de démarrage de Nuxt) ; une version à nonce demanderait un module dédié. Le service worker est servi avec `Cache-Control: no-cache`.

## Performances et suivi

- **Audit du 13/10/2026** (production, mobile émulé en 4G lente) : accueil LCP 4,0 s, CLS 0 ; ordinateur LCP 0,5 s. Pages de médecine : LCP 2,5 s. Depuis, `favicon.png` est passé de 342 Ko à 19 Ko ; une nouvelle mesure est à refaire.
- **Audience** : Umami auto-hébergé (pages, étapes de recherche et de réservation, vitesse d'affichage), consultable par l'équipe.
- **Tableaux de bord** : cockpit d'administration (`/admin`, indicateurs d'usage), Grafana côté API (supervision et alertes), métriques Vercel et Umami pour le site.
- **Montée en charge** : non testée. Le site est sans état et s'appuie sur le CDN pour les pages publiques ; la capacité réelle est limitée par l'API et sa base (un seul serveur).

## Points d'attention à traiter

1. **Région d'exécution des fonctions.** L'en-tête `x-vercel-id: cdg1::iad1::…` de la production indique des fonctions exécutées à Washington (iad1) alors que l'API est en France : latence supplémentaire à chaque appel serveur et transit des cookies par les États-Unis. **Corrigé le 16/10/2026** : `vercel.json` fixe la région de Paris (`cdg1`). À vérifier après le déploiement : la commande `curl -sI https://leya-sante.fr/api/backend/push/public-key | grep -i x-vercel-id` doit afficher `cdg1::cdg1` ; sinon, régler la région dans Vercel (Settings, Functions).
2. **Protection de la branche `main`** : activée le 30/12/2026 sur le dépôt du site, à activer sur celui de l'API.
3. **CSP bloquante** : activée le 16/10/2026 après un relevé sans aucune violation sur 17 pages et 3 parcours (démo, réservation, assistant) ; contrôlée par `tests/e2e/csp.spec.ts`. Reste à surveiller après déploiement : Turnstile et la mesure d'audience, non exercés en local (les journaux `/api/csp-report` signalent tout blocage).
4. **Test de charge** : fait (voir [test-de-charge.md](test-de-charge.md)) ; à rejouer avant une évolution majeure.
5. **Dépendances** (30/12/2026) : `npm audit` signale encore des alertes sans correctif compatible, dont une sérieuse sur `tar`, utilisé seulement pendant la construction (`nitropack`, `@vercel/nft`) et absent du site servi. À revoir à chaque montée de version de Nuxt.
