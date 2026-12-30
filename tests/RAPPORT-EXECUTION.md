# Rapport d'exécution des tests

Généré le 30/12/2026 13:26:42 par `npm run test:report`.

**276 réussis, 0 en échec, 0 ignorés** (durée cumulée 114.8 s).

| Niveau | Fichier | Scénario | Résultat |
|---|---|---|---|
| Unitaire | unit/adminStats.test.ts | cockpit admin : formatage des indicateurs (utils/adminStats) affiche un tiret quand la valeur est absente, jamais « null » ni « NaN » | ✅ |
| Unitaire | unit/adminStats.test.ts | cockpit admin : formatage des indicateurs (utils/adminStats) formate les nombres à la française | ✅ |
| Unitaire | unit/adminStats.test.ts | cockpit admin : formatage des indicateurs (utils/adminStats) formate un taux (fraction de 0 à 1) en pourcentage, une décimale au plus | ✅ |
| Unitaire | unit/adminStats.test.ts | cockpit admin : formatage des indicateurs (utils/adminStats) formate les montants en euros | ✅ |
| Unitaire | unit/adminStats.test.ts | cockpit admin : formatage des indicateurs (utils/adminStats) formate les durées, au singulier en dessous de 2 | ✅ |
| Unitaire | unit/adminStats.test.ts | cockpit admin : ratios et dates formate un ratio avec deux décimales au plus | ✅ |
| Unitaire | unit/adminStats.test.ts | cockpit admin : ratios et dates formate les jours et les mois renvoyés par l'API (YYYY-MM-DD, YYYY-MM), sans décalage de fuseau | ✅ |
| Unitaire | unit/adminStats.test.ts | cockpit admin : ratios et dates rend le texte reçu tel quel si ce n'est pas une date | ✅ |
| Unitaire | unit/adminStats.test.ts | cockpit admin : évolution par rapport à la période précédente donne la variation en pourcentage, avec son signe | ✅ |
| Unitaire | unit/adminStats.test.ts | cockpit admin : évolution par rapport à la période précédente ne divise pas par zéro | ✅ |
| Unitaire | unit/adminStats.test.ts | cockpit admin : évolution par rapport à la période précédente signale l'absence de comparaison | ✅ |
| Unitaire | unit/adminStats.test.ts | cockpit admin : barres empilées empile les séries de bas en haut, à l'échelle de la plus grande barre | ✅ |
| Unitaire | unit/adminStats.test.ts | cockpit admin : barres empilées ne produit aucun NaN quand tout est à zéro, ni quand une valeur manque | ✅ |
| Unitaire | unit/adminStats.test.ts | cockpit admin : barres empilées renvoie une liste vide sans données | ✅ |
| Unitaire | unit/adminStats.test.ts | cockpit admin : semaines sans donnée ajoute à zéro les semaines absentes entre la première et la dernière | ✅ |
| Unitaire | unit/adminStats.test.ts | cockpit admin : semaines sans donnée traverse un changement d'heure et un changement d'année sans décalage | ✅ |
| Unitaire | unit/adminStats.test.ts | cockpit admin : semaines sans donnée laisse intactes une liste vide, une seule semaine ou des semaines déjà consécutives | ✅ |
| Unitaire | unit/adminStats.test.ts | cockpit admin : semaines sans donnée ne boucle pas sur une date illisible | ✅ |
| Unitaire | unit/adminStats.test.ts | cockpit admin : accords et liens accorde le nom avec le nombre (singulier en dessous de 2) | ✅ |
| Unitaire | unit/adminStats.test.ts | cockpit admin : accords et liens n'accepte qu'un lien externe en https | ✅ |
| Unitaire | unit/appointments.test.ts | rendez-vous (utils/appointments) normalise un rendez-vous complet | ✅ |
| Unitaire | unit/appointments.test.ts | rendez-vous (utils/appointments) pour un invité, le contact est l'e-mail et le téléphone | ✅ |
| Unitaire | unit/appointments.test.ts | rendez-vous (utils/appointments) lit une proposition d'autre créneau | ✅ |
| Unitaire | unit/appointments.test.ts | rendez-vous (utils/appointments) ignore les éléments sans identifiant et accepte {data} ou {items} | ✅ |
| Unitaire | unit/appointments.test.ts | rendez-vous (utils/appointments) distingue les statuts actifs | ✅ |
| Unitaire | unit/appointments.test.ts | rendez-vous (utils/appointments) extrait un message d'erreur lisible | ✅ |
| Unitaire | unit/bookingRequests.test.ts | demandes de rendez-vous (utils/bookingRequests) propose les trois moments de la journée | ✅ |
| Unitaire | unit/bookingRequests.test.ts | demandes de rendez-vous (utils/bookingRequests) traduit chaque statut pour le patient | ✅ |
| Unitaire | unit/bookingRequests.test.ts | demandes de rendez-vous (utils/bookingRequests) décrit une disponibilité : jour, date et moment | ✅ |
| Unitaire | unit/bookingRequests.test.ts | demandes de rendez-vous (utils/bookingRequests) borne les dates de demain à J+60 (heure de Paris) | ✅ |
| Unitaire | unit/bookingRequests.test.ts | demandes de rendez-vous (utils/bookingRequests) trie les demandes : en attente d'abord, puis les plus récentes | ✅ |
| Unitaire | unit/chatConsent.test.ts | consentement à l'assistant accepte uniquement la version en cours du texte | ✅ |
| Unitaire | unit/demo.test.ts | démonstration praticien (faux serveur) fournit des rendez-vous fictifs, dont des demandes à confirmer | ✅ |
| Unitaire | unit/demo.test.ts | démonstration praticien (faux serveur) confirme une demande et conserve le changement | ✅ |
| Unitaire | unit/demo.test.ts | démonstration praticien (faux serveur) refuse une demande avec un motif | ✅ |
| Unitaire | unit/demo.test.ts | démonstration praticien (faux serveur) « Simuler une demande » ajoute une demande en attente ; « Réinitialiser » remet l'état de départ | ✅ |
| Unitaire | unit/demo.test.ts | démonstration praticien (faux serveur) enregistre une modification de la fiche et une nouvelle prestation | ✅ |
| Unitaire | unit/demo.test.ts | démonstration praticien (faux serveur) ne propose aucun doublon pour la fiche de démonstration | ✅ |
| Unitaire | unit/demo.test.ts | démonstration praticien (faux serveur) refuse proprement ce qui exige le vrai serveur (photo, suppression de compte, notifications, doublons) | ✅ |
| Unitaire | unit/demo.test.ts | démonstration praticien (faux serveur) laisse passer les routes publiques vers la passerelle (annuaire, fiches, réservation sans compte) | ✅ |
| Unitaire | unit/demo.test.ts | démonstration praticien (faux serveur) la démo liste une demande | ✅ |
| Unitaire | unit/demo.test.ts | démonstration praticien (faux serveur) accepter en démo la retire et ajoute un RDV confirmé | ✅ |
| Unitaire | unit/demo.test.ts | démonstration praticien (faux serveur) accepter en démo sur un créneau occupé répond 409 et garde la demande | ✅ |
| Unitaire | unit/demo.test.ts | démonstration praticien (faux serveur) refuser en démo la retire | ✅ |
| Unitaire | unit/demo.test.ts | démonstration praticien (faux serveur) génère un lien d'agenda fictif et non fonctionnel | ✅ |
| Unitaire | unit/demo.test.ts | fiche publique de démonstration (servie par la passerelle) répond uniquement pour le praticien fictif | ✅ |
| Unitaire | unit/demo.test.ts | fiche publique de démonstration (servie par la passerelle) ne propose que des créneaux à venir | ✅ |
| Unitaire | unit/gateway.test.ts | passerelle : liste blanche des routes relaie les routes publiques attendues, sans authentification | ✅ |
| Unitaire | unit/gateway.test.ts | passerelle : liste blanche des routes exige l'authentification pour l'espace connecté, praticien et administrateur | ✅ |
| Unitaire | unit/gateway.test.ts | passerelle : liste blanche des routes refuse tout ce qui n'est pas listé (création, suppression, listes d'utilisateurs…) | ✅ |
| Unitaire | unit/gateway.test.ts | passerelle : liste blanche des routes refuse les chemins truqués (remontée, encodage, retour à la ligne, majuscules) | ✅ |
| Unitaire | unit/gateway.test.ts | passerelle : liste blanche des routes ancre chaque règle (^…$) pour éviter les correspondances partielles | ✅ |
| Unitaire | unit/gateway.test.ts | passerelle : liste blanche des routes ne met en cache partagé que des routes publiques ; les champs privés ne sortent que pour le propriétaire | ✅ |
| Unitaire | unit/gateway.test.ts | passerelle : données privées retire les champs privés, y compris dans les objets imbriqués et les listes | ✅ |
| Unitaire | unit/gateway.test.ts | passerelle : données privées ne garde que les champs autorisés du corps de requête | ✅ |
| Unitaire | unit/gateway.test.ts | passerelle : validation de la recherche accepte une recherche valide | ✅ |
| Unitaire | unit/gateway.test.ts | passerelle : validation de la recherche refuse les valeurs hors limites ou inconnues | ✅ |
| Unitaire | unit/gateway.test.ts | passerelle : validation de la recherche refuse une zone de carte invalide ou combinée à un rayon | ✅ |
| Unitaire | unit/gateway.test.ts | passerelle : validation de la recherche refuse les tentatives d'injection dans les paramètres | ✅ |
| Unitaire | unit/gateway.test.ts | passerelle : validation des écritures rendez-vous : identifiants entiers, motif de 500 caractères au plus | ✅ |
| Unitaire | unit/gateway.test.ts | passerelle : validation des écritures fiche praticien : formats stricts et champs inconnus ignorés | ✅ |
| Unitaire | unit/gateway.test.ts | passerelle : validation des écritures fiche praticien : l'e-mail de la fiche (renseigné par l'admin) est relayé au bon format, jamais renvoyé | ✅ |
| Unitaire | unit/gateway.test.ts | passerelle : validation des écritures préférences du patient : valeurs connues uniquement | ✅ |
| Unitaire | unit/gateway.test.ts | passerelle : demandes de rendez-vous (praticien non réservable) relaie chaque route avec le bon verbe, l'authentification et la liste blanche attendues | ✅ |
| Unitaire | unit/gateway.test.ts | passerelle : demandes de rendez-vous (praticien non réservable) refuse chaque route avec un autre verbe | ✅ |
| Unitaire | unit/gateway.test.ts | passerelle : demandes de rendez-vous (praticien non réservable) refuse les identifiants non numériques et les chemins voisins | ✅ |
| Unitaire | unit/gateway.test.ts | passerelle : demandes de rendez-vous (praticien non réservable) retire les champs hors liste blanche du corps | ✅ |
| Unitaire | unit/gateway.test.ts | passerelle : demandes de rendez-vous (praticien non réservable) demande : 1 à 3 disponibilités au format attendu, motif de 500 caractères au plus | ✅ |
| Unitaire | unit/gateway.test.ts | passerelle : demandes de rendez-vous (praticien non réservable) acceptation : instant, durée de 15 à 240 minutes, prestation facultative | ✅ |
| Unitaire | unit/gateway.test.ts | passerelle : demandes de rendez-vous (praticien non réservable) refus : motif facultatif de 255 caractères au plus | ✅ |
| Unitaire | unit/gateway.test.ts | passerelle : demandes de rendez-vous (praticien non réservable) désinscription : identifiant entier et jeton base64url | ✅ |
| Unitaire | unit/gateway.test.ts | passerelle : doublons de fiches relaie le choix reprendre / remplacer de la revendication, et rien d’autre | ✅ |
| Unitaire | unit/gateway.test.ts | passerelle : statistiques d'administration relaie les cinq routes en lecture, avec authentification, sans cache partagé ni champs privés | ✅ |
| Unitaire | unit/gateway.test.ts | passerelle : statistiques d'administration ne transmet que la période, et aucun paramètre pour economy | ✅ |
| Unitaire | unit/gateway.test.ts | passerelle : statistiques d'administration refuse les autres chemins et les autres méthodes | ✅ |
| Unitaire | unit/gateway.test.ts | passerelle : statistiques d'administration accepte 7, 30 ou 90 jours, ou aucune période | ✅ |
| Unitaire | unit/gateway.test.ts | passerelle : statistiques d'administration refuse toute autre période avec une erreur 400 | ✅ |
| Unitaire | unit/gateway.test.ts | désinscription en un clic (RFC 8058) relaie l'identifiant et le jeton au backend, puis répond 204 | ✅ |
| Unitaire | unit/gateway.test.ts | désinscription en un clic (RFC 8058) répond 204 sans appeler le backend si le lien est invalide | ✅ |
| Unitaire | unit/gateway.test.ts | désinscription en un clic (RFC 8058) répond 204 même si le backend est injoignable | ✅ |
| Unitaire | unit/gateway.test.ts | passerelle : prospection des praticiens (administration) relaie les cinq routes avec authentification, sans cache, et seulement les champs prévus | ✅ |
| Unitaire | unit/gateway.test.ts | passerelle : prospection des praticiens (administration) refuse les autres verbes et chemins | ✅ |
| Unitaire | unit/gateway.test.ts | passerelle : prospection des praticiens (administration) liste : filtre parmi les valeurs connues, recherche de 100 caractères au plus | ✅ |
| Unitaire | unit/gateway.test.ts | passerelle : prospection des praticiens (administration) mise à jour : statut connu, relance ISO ou null, note de 1 000 caractères au plus, au moins un champ | ✅ |
| Unitaire | unit/gateway.test.ts | passerelle : prospection des praticiens (administration) journal : appel, e-mail, rendez-vous ou note, rien d’autre | ✅ |
| Unitaire | unit/images-uniques.test.ts | photos uniques sur tout le site aucun chemin de photo n'est partagé entre deux emplacements des pages médecines | ✅ |
| Unitaire | unit/images-uniques.test.ts | photos uniques sur tout le site aucune photo des pages médecines n'est affichée ailleurs sur le site | ✅ |
| Unitaire | unit/images-uniques.test.ts | photos uniques sur tout le site aucune photo des pages médecines n'est la même photo qu'une autre, sous un autre nom | ✅ |
| Unitaire | unit/markdown.test.ts | rendu Markdown du chat (anti-XSS) met en forme le Markdown courant | ✅ |
| Unitaire | unit/markdown.test.ts | rendu Markdown du chat (anti-XSS) supprime les scripts et les gestionnaires d'événements | ✅ |
| Unitaire | unit/markdown.test.ts | rendu Markdown du chat (anti-XSS) neutralise les liens javascript: et ouvre les autres liens sans accès à la page | ✅ |
| Unitaire | unit/markdown.test.ts | rendu Markdown du chat (anti-XSS) retire les cadres et les styles | ✅ |
| Unitaire | unit/medecines.test.ts | pages des médecines chaque discipline présente en base a sa page, sans doublon | ✅ |
| Unitaire | unit/medecines.test.ts | pages des médecines osteopathie : contenu complet au format des pages existantes | ✅ |
| Unitaire | unit/medecines.test.ts | pages des médecines naturopathie : contenu complet au format des pages existantes | ✅ |
| Unitaire | unit/medecines.test.ts | pages des médecines sophrologie : contenu complet au format des pages existantes | ✅ |
| Unitaire | unit/medecines.test.ts | pages des médecines acupuncture : contenu complet au format des pages existantes | ✅ |
| Unitaire | unit/medecines.test.ts | pages des médecines hypnotherapie : contenu complet au format des pages existantes | ✅ |
| Unitaire | unit/medecines.test.ts | pages des médecines massage : contenu complet au format des pages existantes | ✅ |
| Unitaire | unit/medecines.test.ts | pages des médecines reflexologie : contenu complet au format des pages existantes | ✅ |
| Unitaire | unit/medecines.test.ts | pages des médecines kinesiologie : contenu complet au format des pages existantes | ✅ |
| Unitaire | unit/medecines.test.ts | pages des médecines shiatsu : contenu complet au format des pages existantes | ✅ |
| Unitaire | unit/medecines.test.ts | pages des médecines chiropraxie : contenu complet au format des pages existantes | ✅ |
| Unitaire | unit/medecines.test.ts | pages des médecines etiopathie : contenu complet au format des pages existantes | ✅ |
| Unitaire | unit/medecines.test.ts | pages des médecines medecine-traditionnelle-chinoise : contenu complet au format des pages existantes | ✅ |
| Unitaire | unit/medecines.test.ts | pages des médecines osteopathie : l'icône et les images existent dans public/ | ✅ |
| Unitaire | unit/medecines.test.ts | pages des médecines naturopathie : l'icône et les images existent dans public/ | ✅ |
| Unitaire | unit/medecines.test.ts | pages des médecines sophrologie : l'icône et les images existent dans public/ | ✅ |
| Unitaire | unit/medecines.test.ts | pages des médecines acupuncture : l'icône et les images existent dans public/ | ✅ |
| Unitaire | unit/medecines.test.ts | pages des médecines hypnotherapie : l'icône et les images existent dans public/ | ✅ |
| Unitaire | unit/medecines.test.ts | pages des médecines massage : l'icône et les images existent dans public/ | ✅ |
| Unitaire | unit/medecines.test.ts | pages des médecines reflexologie : l'icône et les images existent dans public/ | ✅ |
| Unitaire | unit/medecines.test.ts | pages des médecines kinesiologie : l'icône et les images existent dans public/ | ✅ |
| Unitaire | unit/medecines.test.ts | pages des médecines shiatsu : l'icône et les images existent dans public/ | ✅ |
| Unitaire | unit/medecines.test.ts | pages des médecines chiropraxie : l'icône et les images existent dans public/ | ✅ |
| Unitaire | unit/medecines.test.ts | pages des médecines etiopathie : l'icône et les images existent dans public/ | ✅ |
| Unitaire | unit/medecines.test.ts | pages des médecines medecine-traditionnelle-chinoise : l'icône et les images existent dans public/ | ✅ |
| Unitaire | unit/medecines.test.ts | pages des médecines chiropraxie : 5 images rangées dans le dossier de la page | ✅ |
| Unitaire | unit/medecines.test.ts | pages des médecines reflexologie : 5 images rangées dans le dossier de la page | ✅ |
| Unitaire | unit/medecines.test.ts | pages des médecines shiatsu : 5 images rangées dans le dossier de la page | ✅ |
| Unitaire | unit/medecines.test.ts | pages des médecines medecine-traditionnelle-chinoise : 5 images rangées dans le dossier de la page | ✅ |
| Unitaire | unit/medecines.test.ts | pages des médecines kinesiologie : 5 images rangées dans le dossier de la page | ✅ |
| Unitaire | unit/medecines.test.ts | pages des médecines etiopathie : 5 images rangées dans le dossier de la page | ✅ |
| Unitaire | unit/medecines.test.ts | pages des médecines osteopathie : chaque photo libre de droits est créditée (source et licence) | ✅ |
| Unitaire | unit/medecines.test.ts | pages des médecines naturopathie : chaque photo libre de droits est créditée (source et licence) | ✅ |
| Unitaire | unit/medecines.test.ts | pages des médecines sophrologie : chaque photo libre de droits est créditée (source et licence) | ✅ |
| Unitaire | unit/medecines.test.ts | pages des médecines acupuncture : chaque photo libre de droits est créditée (source et licence) | ✅ |
| Unitaire | unit/medecines.test.ts | pages des médecines hypnotherapie : chaque photo libre de droits est créditée (source et licence) | ✅ |
| Unitaire | unit/medecines.test.ts | pages des médecines massage : chaque photo libre de droits est créditée (source et licence) | ✅ |
| Unitaire | unit/medecines.test.ts | pages des médecines reflexologie : chaque photo libre de droits est créditée (source et licence) | ✅ |
| Unitaire | unit/medecines.test.ts | pages des médecines kinesiologie : chaque photo libre de droits est créditée (source et licence) | ✅ |
| Unitaire | unit/medecines.test.ts | pages des médecines shiatsu : chaque photo libre de droits est créditée (source et licence) | ✅ |
| Unitaire | unit/medecines.test.ts | pages des médecines chiropraxie : chaque photo libre de droits est créditée (source et licence) | ✅ |
| Unitaire | unit/medecines.test.ts | pages des médecines etiopathie : chaque photo libre de droits est créditée (source et licence) | ✅ |
| Unitaire | unit/medecines.test.ts | pages des médecines medecine-traditionnelle-chinoise : chaque photo libre de droits est créditée (source et licence) | ✅ |
| Unitaire | unit/medecines.test.ts | médecines citées par l'assistant « La réflexologie plantaire peut vous détendre. » → reflexologie | ✅ |
| Unitaire | unit/medecines.test.ts | médecines citées par l'assistant « Un kinésiologue pourra vous accompagner. » → kinesiologie | ✅ |
| Unitaire | unit/medecines.test.ts | médecines citées par l'assistant « Le shiatsu travaille par pressions. » → shiatsu | ✅ |
| Unitaire | unit/medecines.test.ts | médecines citées par l'assistant « Consultez un chiropracteur pour votre dos. » → chiropraxie | ✅ |
| Unitaire | unit/medecines.test.ts | médecines citées par l'assistant « La chiropraxie agit sur la colonne. » → chiropraxie | ✅ |
| Unitaire | unit/medecines.test.ts | médecines citées par l'assistant « Un étiopathe peut être consulté. » → etiopathie | ✅ |
| Unitaire | unit/medecines.test.ts | médecines citées par l'assistant « La médecine traditionnelle chinoise (MTC) propose… » → medecine-traditionnelle-chinoise | ✅ |
| Unitaire | unit/medecines.test.ts | médecines citées par l'assistant « Pensez à la sophrologie. » → sophrologie | ✅ |
| Unitaire | unit/medecines.test.ts | médecines citées par l'assistant ne confond pas kinésithérapie et kinésiologie, ni la médecine en général avec la MTC | ✅ |
| Unitaire | unit/medecines.test.ts | médecines citées par l'assistant reconnaît le nom de chaque médecine qui a une page | ✅ |
| Unitaire | unit/prospects.test.ts | prospection : statuts et journal (utils/prospects) donne un libellé à chacun des 9 statuts, dans l’ordre du parcours | ✅ |
| Unitaire | unit/prospects.test.ts | prospection : statuts et journal (utils/prospects) distingue les suivis en cours des suivis clos | ✅ |
| Unitaire | unit/prospects.test.ts | prospection : statuts et journal (utils/prospects) décrit chaque entrée du journal | ✅ |
| Unitaire | unit/prospects.test.ts | prospection : date de relance (heure de Paris) fixe la relance à 9 h, heure de Paris, été comme hiver | ✅ |
| Unitaire | unit/prospects.test.ts | prospection : date de relance (heure de Paris) rend le jour de Paris d’une relance pour le champ date, vide sans relance | ✅ |
| Unitaire | unit/prospects.test.ts | prospection : date de relance (heure de Paris) refuse un jour mal formé | ✅ |
| Unitaire | unit/schedule.test.ts | horaires (utils/schedule) construit la semaine depuis les plages du serveur, triées | ✅ |
| Unitaire | unit/schedule.test.ts | horaires (utils/schedule) détecte une fin avant le début, un chevauchement et une plage incomplète | ✅ |
| Unitaire | unit/schedule.test.ts | horaires (utils/schedule) n'envoie que les différences avec le serveur | ✅ |
| Unitaire | unit/schedule.test.ts | horaires (utils/schedule) totalise et formate les durées | ✅ |
| Unitaire | unit/schedule.test.ts | horaires (utils/schedule) convertit une heure de Paris en instant avec le bon décalage (été et hiver) | ✅ |
| Unitaire | unit/slots.test.ts | créneaux (utils/slots) accepte plusieurs formes de réponse de l'API (liste de chaînes, objets, jours) | ✅ |
| Unitaire | unit/slots.test.ts | créneaux (utils/slots) renvoie une liste vide pour une réponse absente ou invalide | ✅ |
| Unitaire | unit/slots.test.ts | créneaux (utils/slots) groupe les créneaux par jour à l'heure de Paris et les trie | ✅ |
| Unitaire | unit/slots.test.ts | créneaux (utils/slots) compte le jour à l'heure de Paris (23 h 30 UTC = lendemain à Paris) | ✅ |
| Unitaire | unit/slots.test.ts | créneaux (utils/slots) calcule les dates relatives | ✅ |
| Unitaire | unit/slots.test.ts | créneaux (utils/slots) restitue le zéro initial des codes postaux stockés en nombre | ✅ |
| Unitaire | unit/urgence.test.ts | détection des urgences avant l'appel à l'IA répond sans attendre avec les numéros d'urgence | ✅ |
| Unitaire | unit/urgence.test.ts | détection des urgences avant l'appel à l'IA laisse passer les demandes ordinaires | ✅ |
| Bout en bout | a11y.spec.ts | accessibilité de / | ✅ |
| Bout en bout | a11y.spec.ts | accessibilité de /politique-de-confidentialite | ✅ |
| Bout en bout | a11y.spec.ts | accessibilité de /mentions-legales | ✅ |
| Bout en bout | a11y.spec.ts | accessibilité de /demo | ✅ |
| Bout en bout | a11y.spec.ts | accessibilité de /inscription-pro | ✅ |
| Bout en bout | a11y.spec.ts | accessibilité de /medecines | ✅ |
| Bout en bout | a11y.spec.ts | accessibilité de /medecines/sophrologie | ✅ |
| Bout en bout | a11y.spec.ts | accessibilité de /medecines/medecine-traditionnelle-chinoise | ✅ |
| Bout en bout | a11y.spec.ts | accessibilité de /trouver-un-praticien | ✅ |
| Bout en bout | a11y.spec.ts | accessibilité de /praticiens-pro | ✅ |
| Bout en bout | a11y.spec.ts | accessibilité de /login | ✅ |
| Bout en bout | a11y.spec.ts | accessibilité de /register | ✅ |
| Bout en bout | a11y.spec.ts | accessibilité de /cgu | ✅ |
| Bout en bout | a11y.spec.ts | accessibilité de /praticiens/demo-claire-fictive | ✅ |
| Bout en bout | admin-prospection.spec.ts | admin : onglet Prospection › liste : alerte, demandes de patients, contacts, statut ; pastille d’alertes dans la navigation | ✅ |
| Bout en bout | admin-prospection.spec.ts | admin : onglet Prospection › filtre : « Alertes » relance la liste avec status=alerts | ✅ |
| Bout en bout | admin-prospection.spec.ts | admin : onglet Prospection › changer le statut envoie un PATCH et met la carte à jour | ✅ |
| Bout en bout | admin-prospection.spec.ts | admin : onglet Prospection › statut refusé par le serveur (409) : le sélecteur revient au statut enregistré, message affiché | ✅ |
| Bout en bout | admin-prospection.spec.ts | admin : onglet Prospection › noter un appel avec une note, puis l’historique | ✅ |
| Bout en bout | admin-prospection.spec.ts | admin : onglet Prospection › prochaine relance : 9 h heure de Paris, puis effacée | ✅ |
| Bout en bout | admin-prospection.spec.ts | admin : onglet Prospection › praticien désinscrit : statut et contacts bloqués, explication affichée | ✅ |
| Bout en bout | admin-prospection.spec.ts | admin : onglet Prospection › liste vide et erreur du serveur | ✅ |
| Bout en bout | admin-prospection.spec.ts | admin : onglet Prospection › accessibilité | ✅ |
| Bout en bout | admin-prospection.spec.ts | admin : onglet Prospection › vue d’ensemble : praticiens à contacter et relances dues, avec lien vers la prospection | ✅ |
| Bout en bout | admin.spec.ts | cockpit admin : accès › un compte patient est renvoyé vers l'accueil | ✅ |
| Bout en bout | admin.spec.ts | cockpit admin : connexion dédiée sur /admin › sans session, /admin affiche la connexion administrateur, sans choix patient ou praticien | ✅ |
| Bout en bout | admin.spec.ts | cockpit admin : connexion dédiée sur /admin › connexion réussie : le cockpit s'affiche à la même adresse | ✅ |
| Bout en bout | admin.spec.ts | cockpit admin : connexion dédiée sur /admin › une page du cockpit renvoie vers /admin, puis y revient après la connexion | ✅ |
| Bout en bout | admin.spec.ts | cockpit admin : connexion dédiée sur /admin › identifiants incorrects : message d'erreur, pas de session | ✅ |
| Bout en bout | admin.spec.ts | cockpit admin : connexion dédiée sur /admin › compte sans droit d'administration : refusé et aussitôt déconnecté | ✅ |
| Bout en bout | admin.spec.ts | cockpit admin : connexion dédiée sur /admin › une redirection vers un autre site est ignorée | ✅ |
| Bout en bout | admin.spec.ts | cockpit admin : vue d'ensemble › six tuiles avec leur évolution, éléments à traiter et navigation | ✅ |
| Bout en bout | admin.spec.ts | cockpit admin : vue d'ensemble › base de tracking indisponible : tirets et message, les autres tuiles restent affichées | ✅ |
| Bout en bout | admin.spec.ts | cockpit admin : vue d'ensemble › changer de période : indicateur de mise à jour, puis nouveaux chiffres et nouvelles dates | ✅ |
| Bout en bout | admin.spec.ts | cockpit admin : vue d'ensemble › erreur du serveur : message d'alerte, pas de page blanche | ✅ |
| Bout en bout | admin.spec.ts | cockpit admin : pages d'indicateurs › inscriptions : comptes créés, activation et tableau de rétention | ✅ |
| Bout en bout | admin.spec.ts | cockpit admin : pages d'indicateurs › inscriptions : message clair quand la base de tracking est indisponible (503) | ✅ |
| Bout en bout | admin.spec.ts | cockpit admin : pages d'indicateurs › réservations : taux, graphique hebdomadaire avec ses données, offre | ✅ |
| Bout en bout | admin.spec.ts | cockpit admin : pages d'indicateurs › réservations : séries vides et valeurs absentes sans erreur | ✅ |
| Bout en bout | admin.spec.ts | cockpit admin : pages d'indicateurs › demandes : indicateurs et liens vers les pages de traitement | ✅ |
| Bout en bout | admin.spec.ts | cockpit admin : pages d'indicateurs › économie : estimations affichées avec leurs hypothèses, tiret sans budget | ✅ |
| Bout en bout | admin.spec.ts | cockpit admin : pages d'indicateurs › économie : erreur du serveur signalée | ✅ |
| Bout en bout | auth.spec.ts | comptes : formulaires › inscription : le mot de passe doit faire 8 caractères avec un chiffre, et les conditions sont obligatoires | ✅ |
| Bout en bout | auth.spec.ts | comptes : formulaires › connexion : des identifiants faux affichent une erreur sans ouvrir de session | ✅ |
| Bout en bout | auth.spec.ts | comptes : formulaires › les pages privées renvoient vers la connexion | ✅ |
| Bout en bout | auth.spec.ts | comptes : formulaires › l'administration est inaccessible sans compte administrateur | ✅ |
| Bout en bout | auth.spec.ts | comptes : formulaires › la passerelle refuse les routes non prévues | ✅ |
| Bout en bout | booking-request.spec.ts | fiche non revendiquée : demande non confirmée annoncée, connexion avec retour sur la fiche | ✅ |
| Bout en bout | booking-request.spec.ts | fiche non revendiquée : accessibilité du formulaire de demande | ✅ |
| Bout en bout | booking-request.spec.ts | fiche non revendiquée : formulaire du patient (1 à 3 disponibilités, consentement si motif), sans envoi | ✅ |
| Bout en bout | booking-request.spec.ts | lien de l'e-mail au praticien (?revendiquer=1) : la page défile jusqu'au bloc de revendication | ✅ |
| Bout en bout | booking-request.spec.ts | page de désinscription : bouton de confirmation, aucun appel à l'API avant le clic | ✅ |
| Bout en bout | booking-request.spec.ts | administration (API simulée dans le navigateur) › demandes sans contact : l'admin retrouve la fiche et renseigne son e-mail | ✅ |
| Bout en bout | chat-consent.spec.ts | assistant : consentement explicite › rien ne peut être envoyé avant l'accord | ✅ |
| Bout en bout | chat-consent.spec.ts | assistant : consentement explicite › après l'accord, le message part avec la version acceptée ; l'accord est retenu puis retirable | ✅ |
| Bout en bout | chat-consent.spec.ts | assistant : consentement explicite › une question passée dans l'adresse attend l'accord | ✅ |
| Bout en bout | csp.spec.ts | la politique de sécurité est bien envoyée en mode bloquant | ✅ |
| Bout en bout | csp.spec.ts | aucune violation de la politique sur les pages principales | ✅ |
| Bout en bout | demo.spec.ts | démo praticien › le tableau de bord montre des rendez-vous et des demandes fictifs | ✅ |
| Bout en bout | demo.spec.ts | démo praticien › confirmer une demande la fait passer en « confirmé » | ✅ |
| Bout en bout | demo.spec.ts | démo praticien › « Simuler une demande » ajoute une demande, « Réinitialiser » la retire | ✅ |
| Bout en bout | demo.spec.ts | démo praticien › accepter une demande reçue avant l'inscription crée un rendez-vous confirmé | ✅ |
| Bout en bout | demo.spec.ts | démo praticien › une modification de la fiche est enregistrée pendant la visite | ✅ |
| Bout en bout | demo.spec.ts | démo praticien › les fonctions qui exigent le vrai serveur sont refusées proprement | ✅ |
| Bout en bout | demo.spec.ts | démo praticien › « Quitter la démo » ferme l'espace et ramène à la page Praticiens | ✅ |
| Bout en bout | google-rating.spec.ts | note Google sur la fiche praticien › praticien de confiance : badge dans la carte de la note et dans les repères, logo Google Maps | ✅ |
| Bout en bout | google-rating.spec.ts | note Google sur la fiche praticien › praticien sans le badge : la note reste affichée, sans « Praticien de confiance » | ✅ |
| Bout en bout | medecines.spec.ts | la liste des médecines affiche les 12 disciplines, avec leur nombre de praticiens | ✅ |
| Bout en bout | medecines.spec.ts | la recherche de la liste trouve une nouvelle médecine par son nom | ✅ |
| Bout en bout | medecines.spec.ts | page reflexologie : images, nombre de praticiens et lien vers la recherche filtrée | ✅ |
| Bout en bout | medecines.spec.ts | page kinesiologie : images, nombre de praticiens et lien vers la recherche filtrée | ✅ |
| Bout en bout | medecines.spec.ts | page shiatsu : images, nombre de praticiens et lien vers la recherche filtrée | ✅ |
| Bout en bout | medecines.spec.ts | page chiropraxie : images, nombre de praticiens et lien vers la recherche filtrée | ✅ |
| Bout en bout | medecines.spec.ts | page etiopathie : images, nombre de praticiens et lien vers la recherche filtrée | ✅ |
| Bout en bout | medecines.spec.ts | page medecine-traditionnelle-chinoise : images, nombre de praticiens et lien vers la recherche filtrée | ✅ |
| Bout en bout | medecines.spec.ts | le titre et le compteur d'une médecine au nom long tiennent sur un petit téléphone | ✅ |
| Bout en bout | medecines.spec.ts | l'accueil montre six médecines et un bouton vers les 12 ; le pied de page mène aux nouvelles | ✅ |
| Bout en bout | medecines.spec.ts | la recherche de praticiens filtre sur une nouvelle médecine | ✅ |
| Bout en bout | pages.spec.ts | page / : balises de base et aucune erreur JavaScript | ✅ |
| Bout en bout | pages.spec.ts | page /medecines : balises de base et aucune erreur JavaScript | ✅ |
| Bout en bout | pages.spec.ts | page /medecines/sophrologie : balises de base et aucune erreur JavaScript | ✅ |
| Bout en bout | pages.spec.ts | page /medecines/osteopathie : balises de base et aucune erreur JavaScript | ✅ |
| Bout en bout | pages.spec.ts | page /medecines/reflexologie : balises de base et aucune erreur JavaScript | ✅ |
| Bout en bout | pages.spec.ts | page /medecines/kinesiologie : balises de base et aucune erreur JavaScript | ✅ |
| Bout en bout | pages.spec.ts | page /medecines/shiatsu : balises de base et aucune erreur JavaScript | ✅ |
| Bout en bout | pages.spec.ts | page /medecines/chiropraxie : balises de base et aucune erreur JavaScript | ✅ |
| Bout en bout | pages.spec.ts | page /medecines/etiopathie : balises de base et aucune erreur JavaScript | ✅ |
| Bout en bout | pages.spec.ts | page /medecines/medecine-traditionnelle-chinoise : balises de base et aucune erreur JavaScript | ✅ |
| Bout en bout | pages.spec.ts | page /trouver-un-praticien : balises de base et aucune erreur JavaScript | ✅ |
| Bout en bout | pages.spec.ts | page /praticiens-pro : balises de base et aucune erreur JavaScript | ✅ |
| Bout en bout | pages.spec.ts | page /cgu : balises de base et aucune erreur JavaScript | ✅ |
| Bout en bout | pages.spec.ts | page /mentions-legales : balises de base et aucune erreur JavaScript | ✅ |
| Bout en bout | pages.spec.ts | page /politique-de-confidentialite : balises de base et aucune erreur JavaScript | ✅ |
| Bout en bout | pages.spec.ts | robots.txt et sitemap : pages privées exclues, pages publiques listées | ✅ |
| Bout en bout | pages.spec.ts | page introuvable : vraie 404 avec liens de retour | ✅ |
| Bout en bout | pages.spec.ts | le manifeste PWA et le service worker sont servis | ✅ |
| Bout en bout | pages.spec.ts | en-têtes de sécurité | ✅ |
| Bout en bout | pages.spec.ts | politique de confidentialité : demandes de rendez-vous auprès de praticiens non inscrits | ✅ |
| Bout en bout | responsive.spec.ts | pas de défilement horizontal à 320 × 568 | ✅ |
| Bout en bout | responsive.spec.ts | pas de défilement horizontal à 375 × 812 | ✅ |
| Bout en bout | responsive.spec.ts | pas de défilement horizontal à 768 × 1024 | ✅ |
| Bout en bout | responsive.spec.ts | pas de défilement horizontal à 1024 × 768 | ✅ |
| Bout en bout | responsive.spec.ts | pas de défilement horizontal à 1366 × 768 | ✅ |
| Bout en bout | responsive.spec.ts | pas de défilement horizontal à 1920 × 1080 | ✅ |
| Bout en bout | responsive.spec.ts | la carte « Demander à Léya » reste visible sans défiler sur un portable courant (1366 × 768) | ✅ |
| Bout en bout | responsive.spec.ts | le formulaire de connexion tient dans un écran de portable peu haut (1280 × 620) | ✅ |
| Bout en bout | search.spec.ts | recherche de praticiens › une ville est cherchée dans un rayon de 15 km, triée par distance | ✅ |
| Bout en bout | search.spec.ts | recherche de praticiens › un nom reste une recherche par nom | ✅ |
| Bout en bout | search.spec.ts | recherche de praticiens › « Chercher plutôt un praticien nommé » bascule vers la recherche par nom | ✅ |
| Bout en bout | search.spec.ts | recherche de praticiens › la vue Carte affiche la carte et la liste des praticiens de la zone | ✅ |
| Bout en bout | search.spec.ts | recherche de praticiens › la page d'une médecine mène à la recherche filtrée | ✅ |
| Bout en bout | skip-link.spec.ts | le premier élément au clavier permet d'aller directement au contenu | ✅ |

## Contrastes de couleurs à corriger (suivis, non bloquants)

Relevés par axe-core (WCAG AA) sur les pages publiques. Les corriger demande de valider des changements de couleurs de la charte.

- 1 éléments sur /medecines
- 7 éléments sur /medecines/sophrologie
- 6 éléments sur /medecines/medecine-traditionnelle-chinoise
- 15 éléments sur /trouver-un-praticien
- 4 éléments sur /praticiens-pro
