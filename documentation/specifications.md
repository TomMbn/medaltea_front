# Spécifications techniques

Ce document fixe ce que Léya doit faire et les contraintes à respecter. Les choix d'architecture sont décrits dans [architecture.md](architecture.md), les outils retenus dans [choix-technologiques.md](choix-technologiques.md).

## Contexte et objectifs

Léya met en relation des personnes qui s'intéressent aux médecines douces avec des praticiens. Le projet est étudiant, sans budget : pas de paiement, pas de service tiers payant, et rien d'affiché qui ne fonctionne pas. Le site est public et utilisé par de vraies personnes, le RGPD s'applique donc en entier.

## Acteurs

| Acteur | Droits |
|---|---|
| Visiteur | Consulter les médecines et les fiches, chercher un praticien, réserver sans compte |
| Patient | En plus : assistant IA, rendez-vous, préférences, export et suppression de ses données |
| Praticien | Fiche, horaires, absences, prestations, agenda, traitement des demandes, statistiques de vues |
| Administrateur | Revendications, fiches, indicateurs agrégés, prospection des praticiens non inscrits |

## Exigences fonctionnelles

| Réf. | Exigence | Acteur |
|---|---|---|
| EF01 | Présenter chaque médecine et les praticiens associés | Visiteur |
| EF02 | Chercher un praticien par ville (rayon), par nom ou par médecine, en liste et sur une carte | Visiteur |
| EF03 | Afficher une fiche praticien avec prestations, horaires et disponibilités | Visiteur |
| EF04 | Créer un compte, se connecter, se déconnecter | Patient, praticien |
| EF05 | Réserver un créneau avec ou sans compte, avec motif facultatif | Visiteur, patient |
| EF06 | Demander un rendez-vous à un praticien non inscrit | Visiteur, patient |
| EF07 | Suivre, annuler et exporter (iCal) ses rendez-vous | Patient |
| EF08 | Confirmer, refuser ou proposer un autre créneau | Praticien |
| EF09 | Gérer sa fiche, ses horaires, ses absences et ses prestations | Praticien |
| EF10 | Voir son agenda par jour, semaine et mois et s'y abonner (iCal) | Praticien |
| EF11 | Recevoir des notifications push au contenu neutre | Patient, praticien |
| EF12 | Dialoguer avec un assistant qui oriente sans poser de diagnostic, après accord explicite | Patient |
| EF13 | Revendiquer une fiche existante et traiter les revendications | Praticien, administrateur |
| EF14 | Suivre des indicateurs agrégés et la prospection des praticiens | Administrateur |
| EF15 | Essayer l'espace praticien avec des données fictives | Visiteur |

## Exigences non fonctionnelles

| Réf. | Domaine | Exigence | Contrôle |
|---|---|---|---|
| ENF01 | Sécurité | Le navigateur n'atteint l'API que par une liste blanche de routes | `tests/unit/gateway.test.ts` |
| ENF02 | Sécurité | Jeton dans un cookie `httpOnly`, secrets côté serveur uniquement | `tests/e2e/auth.spec.ts` |
| ENF03 | Sécurité | Politique de sécurité du contenu bloquante en production | `tests/e2e/csp.spec.ts` |
| ENF04 | Sécurité | HTML produit par l'assistant assaini avant affichage | `tests/unit/markdown.test.ts` |
| ENF05 | Vie privée | Aucune conversation enregistrée ; accord explicite avant tout envoi à l'IA | `tests/e2e/chat-consent.spec.ts` |
| ENF06 | Accessibilité | Aucune anomalie WCAG 2.1 A ou AA critique ou sérieuse (contrastes suivis à part) | `tests/e2e/a11y.spec.ts`, `skip-link.spec.ts` |
| ENF07 | Ergonomie | Aucun défilement horizontal de 320 à 1920 px | `tests/e2e/responsive.spec.ts` |
| ENF08 | Référencement | Pages publiques rendues côté serveur, sitemap, adresses canoniques | `tests/e2e/pages.spec.ts` |
| ENF09 | Disponibilité | Message clair si un service externe est indisponible | Recettage manuel |

## Contraintes et hors périmètre

- Navigateurs récents, ordinateur et mobile ; installable comme application web (PWA).
- Interface en français, heures affichées à l'heure de Paris.
- Hors périmètre faute de structure juridique ou de budget : abonnement et paiement, messagerie, avis patients, stockage de données de santé, synchronisation avec Google Agenda ou Outlook, SMS.
