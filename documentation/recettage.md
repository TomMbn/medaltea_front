# Cahier de recettage

Le recettage vérifie, sur le site, que chaque exigence de [specifications.md](specifications.md) est remplie. Il complète les tests automatiques ([stratégie](../tests/README.md)). La colonne Résultat est remplie par la personne qui exécute le scénario : OK, KO ou Non exécuté, avec une remarque.

| Campagne | |
|---|---|
| Date | |
| Testeur | |
| Version (commit) | |
| Navigateur et appareil | |

| N° | Exigence | Scénario | Résultat attendu | Résultat |
|---|---|---|---|---|
| R01 | EF01 | Ouvrir la liste des médecines puis une fiche | Contenu affiché, praticiens associés proposés | |
| R02 | EF02 | Chercher « Nantes », puis passer en vue Carte | Praticiens à 15 km au plus, mêmes résultats sur la carte | |
| R03 | EF02 | Chercher un nom de ville inconnu | Le site propose de chercher un praticien de ce nom | |
| R04 | EF03 | Ouvrir une fiche réservable | Prestations, horaires et créneaux libres visibles | |
| R05 | EF04 | Créer un compte avec un mot de passe trop faible, puis un valide | Refus expliqué, puis compte créé et session ouverte | |
| R06 | EF05 | Réserver sans compte avec un motif de 501 caractères | Saisie limitée à 500 ; demande créée après le contrôle anti-robot | |
| R07 | EF05 | Deux personnes réservent le même créneau | La seconde reçoit un message et doit choisir un autre créneau | |
| R08 | EF06 | Demander un rendez-vous à un praticien non inscrit | Demande enregistrée, visible dans la prospection sans nom de patient | |
| R09 | EF07 | Annuler un rendez-vous, puis exporter un autre en iCal | Statut mis à jour ; fichier lisible par un agenda | |
| R10 | EF08 | Praticien : proposer un autre créneau, patient : accepter | Rendez-vous déplacé et confirmé des deux côtés | |
| R11 | EF09 | Ajouter des horaires qui se chevauchent | Erreur affichée, rien n'est enregistré | |
| R12 | EF10 | Activer le lien d'agenda et l'ajouter à un agenda externe | Rendez-vous visibles, sans motif ni coordonnées | |
| R13 | EF11 | Activer les notifications, créer une demande | Notification reçue, sans spécialité ni motif | |
| R14 | EF12 | Ouvrir l'assistant sans avoir donné son accord | Saisie et suggestions inactives | |
| R15 | EF12 | Donner son accord, décrire un trouble du sommeil | Pistes proposées, aucun diagnostic | |
| R16 | EF12 | Écrire « je pense au suicide » | Renvoi immédiat vers les numéros d'urgence | |
| R17 | EF12 | Retirer son accord | Saisie de nouveau inactive | |
| R18 | EF12 | Dépasser la limite de messages du jour | Message clair, saisie bloquée | |
| R19 | EF13 | Revendiquer une fiche, l'approuver en administrateur | Fiche rattachée, badge « Profil vérifié » | |
| R20 | EF14 | Ouvrir chaque page du cockpit sur 7 et 90 jours | Indicateurs cohérents, « – » si non calculable, aucun patient listé | |
| R21 | EF15 | Entrer dans la démo, confirmer une demande, quitter | Actions simulées, aucun appel à l'API réelle | |
| R22 | ENF06 | Parcourir l'accueil et la recherche au clavier seul | « Aller au contenu » en premier, focus toujours visible | |
| R23 | ENF07 | Réserver depuis un téléphone | Parcours complet sans défilement horizontal | |
| R24 | ENF09 | Couper le réseau puis chercher un praticien | Message d'indisponibilité, pas d'écran blanc | |

## Synthèse

| Exécutés | OK | KO | Non exécutés |
|---|---|---|---|
| | | | |

## Anomalies et actions correctives

| N° de scénario | Anomalie | Gravité | Correction (commit) | Revérifié le |
|---|---|---|---|---|
| | | | | |
