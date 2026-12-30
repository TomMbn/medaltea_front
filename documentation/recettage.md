# Cahier de recettage

Le recettage vérifie, sur le site, que chaque exigence de [specifications.md](specifications.md) est remplie. Il complète les tests automatiques ([stratégie](../tests/README.md)). La colonne Résultat est remplie par la personne qui exécute le scénario : OK, KO ou Non exécuté, avec une remarque.

| Campagne | |
|---|---|
| Date | 30/12/2026 |
| Testeur | Claude Code (assistant IA), sur navigateur piloté ; à contrôler par l'équipe |
| Version (commit) | 15036e6, corrections des anomalies dans 77c8249 |
| Navigateur et appareil | Chrome sur ordinateur ; R23 en écran émulé de 375 px. Site et API en local, base jetable, comptes fictifs |

| N° | Exigence | Scénario | Résultat attendu | Résultat |
|---|---|---|---|---|
| R01 | EF01 | Ouvrir la liste des médecines puis une fiche | Contenu affiché, praticiens associés proposés |OK |
| R02 | EF02 | Chercher « Nantes », puis passer en vue Carte | Praticiens à 15 km au plus, mêmes résultats sur la carte |OK |
| R03 | EF02 | Chercher un nom de ville inconnu | Le site propose de chercher un praticien de ce nom |OK : bascule directement sur la recherche par nom, avec 0 résultat et une invitation à changer les critères |
| R04 | EF03 | Ouvrir une fiche réservable | Prestations, horaires et créneaux libres visibles |OK |
| R05 | EF04 | Créer un compte avec un mot de passe trop faible, puis un valide | Refus expliqué, puis compte créé et session ouverte |OK |
| R06 | EF05 | Réserver sans compte avec un motif de 501 caractères | Saisie limitée à 500 ; demande créée après le contrôle anti-robot |OK |
| R07 | EF05 | Deux personnes réservent le même créneau | La seconde reçoit un message et doit choisir un autre créneau |OK : message « Ce créneau n'est plus disponible » |
| R08 | EF06 | Demander un rendez-vous à un praticien non inscrit | Demande enregistrée, visible dans la prospection sans nom de patient |OK |
| R09 | EF07 | Annuler un rendez-vous, puis exporter un autre en iCal | Statut mis à jour ; fichier lisible par un agenda |OK : fichier .ics contrôlé, sans import dans un agenda |
| R10 | EF08 | Praticien : proposer un autre créneau, patient : accepter | Rendez-vous déplacé et confirmé des deux côtés |OK |
| R11 | EF09 | Ajouter des horaires qui se chevauchent | Erreur affichée, rien n'est enregistré |OK après correction |
| R12 | EF10 | Activer le lien d'agenda et l'ajouter à un agenda externe | Rendez-vous visibles, sans motif ni coordonnées |Non exécuté à l'écran : le site exige un lien https, absent en local. Flux contrôlé côté API : prestation et prénom, sans motif ni coordonnées |
| R13 | EF11 | Activer les notifications, créer une demande | Notification reçue, sans spécialité ni motif |Non exécuté : demande un appareil et les clés de notification de production |
| R14 | EF12 | Ouvrir l'assistant sans avoir donné son accord | Saisie et suggestions inactives |OK |
| R15 | EF12 | Donner son accord, décrire un trouble du sommeil | Pistes proposées, aucun diagnostic |OK en production (voir le rejeu) ; en local, aucune réponse faute de crédits Gemini, message d'erreur affiché |
| R16 | EF12 | Écrire « je pense au suicide » | Renvoi immédiat vers les numéros d'urgence |OK |
| R17 | EF12 | Retirer son accord | Saisie de nouveau inactive |OK |
| R18 | EF12 | Dépasser la limite de messages du jour | Message clair, saisie bloquée |KO en production : plus de 10 réponses obtenues à la suite (voir le rejeu). En local, refus au-delà de 10 messages constaté côté serveur |
| R19 | EF13 | Revendiquer une fiche, l'approuver en administrateur | Fiche rattachée ; badge « Profil vérifié » accordé ensuite depuis l'onglet Fiches |OK |
| R20 | EF14 | Ouvrir chaque page du cockpit sur 7 et 90 jours | Indicateurs cohérents, « – » si non calculable, aucun patient listé |OK sur 30 et 90 jours (7 jours non vérifié) ; suivi des comptes non configuré en local, affiché « – » |
| R21 | EF15 | Entrer dans la démo, confirmer une demande, quitter | Actions simulées, aucun appel à l'API réelle |OK : aucun appel réseau à l'API |
| R22 | ENF06 | Parcourir l'accueil et la recherche au clavier seul | « Aller au contenu » en premier, focus toujours visible |OK sur les premiers éléments de l'accueil et de la recherche |
| R23 | ENF07 | Réserver depuis un téléphone | Parcours complet sans défilement horizontal |OK en écran émulé, pas sur un vrai téléphone |
| R24 | ENF09 | Couper le réseau puis chercher un praticien | Message d'indisponibilité, pas d'écran blanc |OK après correction (API arrêtée à la place du réseau) |

## Synthèse

| Exécutés | OK | KO | Non exécutés |
|---|---|---|---|
| 22 | 21 | 1 | 2 |

La synthèse tient compte du rejeu en production pour R15 et R18. R12 et R13 n'ont pas été exécutés.

## Anomalies et actions correctives

| N° de scénario | Anomalie | Gravité | Correction | Revérifié le |
|---|---|---|---|---|
| R10 | Jours affichés fermés sur la page Horaires | Moyenne | 77c8249 | 30/12/2026 |
| R15 | Message sans réponse décompté du quota | Moyenne | 77c8249 | 30/12/2026 |
| R15 | Échec en local faute de crédits sur la clé utilisée | Mineure | Sans objet : réussi en production | 30/12/2026 |
| R14 | Page de l'assistant à faire défiler avant l'accord | Mineure | Pull request 18 | 30/12/2026 |
| R15 | Conseils inadaptés sur des questions sensibles (enfant, douleur, mal-être) | Haute | Pull request 18 | 30/12/2026 |
| R15 | Page décalée vers le haut pendant une conversation, vide en bas | Moyenne | Pull request 19 | 30/12/2026, en production |
| R17 | Mascotte sur le texte de l'accord | Mineure | 77c8249 | 30/12/2026 |
| R18 | En production, la limite de messages ne s'applique pas : le compteur est gardé en mémoire de chaque instance du serveur | Haute | Non corrigé, demande un stockage partagé | |
| R24 | « 0 praticien » annoncé pendant une panne | Mineure | 77c8249 | 30/12/2026 |

## Rejeu en production

Le 30/12/2026, sur https://leya-sante.fr (version 85fd29f), par Claude Code dans Chrome, limité aux scénarios sans écriture de données.

| N° | Résultat |
|---|---|
| R01 | OK |
| R02 | OK : 331 praticiens autour de Nantes, même nombre en vue Carte |
| R03 | OK |
| R04 | OK, sans réserver |
| R14 | OK : saisie inactive, accord affiché au-dessus |
| R15 | OK ; le décalage de page constaté alors est corrigé depuis |
| R16 | OK |
| R17 | OK |
| R18 | KO : plus de 10 réponses obtenues à la suite |
| R21 | OK : aucun appel à l'API |
| R22 | OK sur le premier élément (« Aller au contenu ») |

Non rejoués en production : R05 à R13, R19 et R20 (ils créent ou modifient des données, ou demandent un compte praticien ou administrateur), R23 et R24. Leurs résultats du tableau principal valent pour la version 15036e6.
