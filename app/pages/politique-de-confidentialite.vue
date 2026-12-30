<template>
  <LegalPage title="Politique de confidentialité">
    <p>
      {{ legal.brandName }} accorde une grande importance à la protection de vos données personnelles. Cette politique
      explique quelles données nous collectons, pourquoi, et comment exercer vos droits, conformément au
      Règlement général sur la protection des données (RGPD) et à la loi Informatique et Libertés.
    </p>

    <h2>Responsable du traitement</h2>
    <p>
      L'éditeur du site {{ legal.siteUrl }} (identité communiquée à l'hébergeur, voir les
      <NuxtLink to="/mentions-legales">mentions légales</NuxtLink>). Contact :
      <a :href="`mailto:${legal.contactEmail}`">{{ legal.contactEmail }}</a>.
    </p>

    <h2>Données collectées et finalités</h2>
    <table>
      <thead>
        <tr><th>Finalité</th><th>Données</th><th>Base légale</th><th>Durée de conservation</th></tr>
      </thead>
      <tbody>
        <tr>
          <td>Création et gestion du compte</td>
          <td>Adresse email, mot de passe (chiffré)</td>
          <td>Exécution du contrat</td>
          <td>Durée du compte, puis suppression à la demande</td>
        </tr>
        <tr>
          <td>Réservation sans compte</td>
          <td>Prénom, nom, e-mail, téléphone, motif facultatif</td>
          <td>Exécution du service demandé ; votre consentement explicite pour le motif</td>
          <td>Une demande non traitée expire sous 48 h ; vos coordonnées sont anonymisées 90 jours après la date du rendez-vous ; vous pouvez les supprimer avec le lien de gestion</td>
        </tr>
        <tr>
          <td>Rendez-vous avec un compte</td>
          <td>Créneau, prestation, motif facultatif</td>
          <td>Exécution du contrat ; votre consentement pour le motif</td>
          <td>Durée du compte ; le motif est effacé 24 mois après la fin du rendez-vous</td>
        </tr>
        <tr>
          <td>Assistant virtuel (chatbot)</td>
          <td>Messages que vous saisissez, pouvant contenir des informations de santé</td>
          <td>Votre consentement explicite</td>
          <td>Non conservés par {{ legal.brandName }} : ils sont traités le temps de la réponse</td>
        </tr>
        <tr>
          <td>Authentification et sécurité</td>
          <td>Cookies de session, données techniques de connexion</td>
          <td>Intérêt légitime / exécution du contrat</td>
          <td>7 jours (cookies de session)</td>
        </tr>
        <tr>
          <td>Mesure d'audience anonyme</td>
          <td>
            Pages consultées (sans les paramètres de l'adresse, hormis les codes de campagne « utm »), site de
            provenance, type d'appareil, navigateur, système, langue, pays et ville approximative, vitesse d'affichage
            des pages, étapes de la recherche et de la réservation (sans le texte saisi). L'adresse IP n'est pas conservée
          </td>
          <td>Intérêt légitime</td>
          <td>13 mois, puis suppression automatique</td>
        </tr>
        <tr>
          <td>Statistiques d'usage du service (comptes connectés)</td>
          <td>
            Type d'action et date, rôle (patient ou praticien), identifiant de compte pseudonymisé, identifiant de la
            fiche et activité de planning pour les praticiens (prestations, horaires, confirmation et suivi des rendez-vous). Jamais le contenu des messages, les symptômes, les motifs de rendez-vous,
            l'email ou le nom
          </td>
          <td>Intérêt légitime (amélioration du service)</td>
          <td>13 mois au plus ; supprimées avec votre compte ou dès votre opposition</td>
        </tr>
        <tr>
          <td>Recherche « autour de moi » (facultative)</td>
          <td>Position approximative de votre appareil (arrondie à environ 1 km), uniquement si vous l'autorisez dans votre navigateur</td>
          <td>Votre consentement</td>
          <td>Non conservée : utilisée le temps de la recherche pour trier les praticiens par distance</td>
        </tr>
        <tr>
          <td>Présentation de fiches de praticiens dans l'annuaire</td>
          <td>Nom, prénom, spécialités, adresse et téléphone professionnels, site web. Informations professionnelles publiques ou fournies par le praticien</td>
          <td>Intérêt légitime (faciliter la recherche d'un praticien) ; pour une fiche gérée par le praticien, exécution du contrat</td>
          <td>Tant que la fiche est en ligne ; suppression sur demande</td>
        </tr>
        <tr>
          <td>Revendication d'une fiche par un praticien</td>
          <td>Message, numéro RPPS et/ou SIRET (facultatifs), identité du compte demandeur</td>
          <td>Intérêt légitime (vérifier l'identité du demandeur)</td>
          <td>Le temps de l'instruction de la demande, puis un an après la décision</td>
        </tr>
        <tr>
          <td>Lien d'abonnement à l'agenda (praticiens)</td>
          <td>Prestation et prénom du patient, jamais le motif, le téléphone ni l'e-mail</td>
          <td>Consentement du praticien, qui active lui-même le lien</td>
          <td>Jusqu'à désactivation du lien</td>
        </tr>
        <tr>
          <td>Suivi des échanges avec un praticien non inscrit (prospection)</td>
          <td>Coordonnées professionnelles de la fiche, statut, dates et notes des contacts, nombre de demandes reçues (aucune donnée de patient)</td>
          <td>Intérêt légitime (proposer au praticien de rejoindre le service) ; vous pouvez vous y opposer</td>
          <td>3 ans sans activité, sauf collaboration en cours ; l'opposition est conservée pour être respectée</td>
        </tr>
        <tr>
          <td>Échanges avec notre équipe</td>
          <td>Email et contenu de votre message</td>
          <td>Intérêt légitime</td>
          <td>3 ans après le dernier contact</td>
        </tr>
      </tbody>
    </table>

    <h2>Données de santé et assistant virtuel</h2>
    <p>
      L'assistant virtuel est réservé aux personnes majeures.
      Les messages envoyés à l'assistant virtuel peuvent révéler des informations relatives à votre santé, qui sont des
      données sensibles. Nous vous recommandons de ne pas y communiquer d'informations qui vous identifient directement.
      Ces messages sont traités avec votre consentement explicite, demandé avant votre premier message et que vous pouvez
      retirer à tout moment depuis la page de l'assistant, et sont
      transmis à notre sous-traitant Google (modèle Gemini) pour générer les réponses. {{ legal.brandName }} ne
      conserve pas ces conversations. Dans le cadre du service payant utilisé, Google n'utilise pas ces messages pour améliorer
      ses produits, mais les conserve pendant une durée limitée pour détecter les usages abusifs.
    </p>

    <h2>Fiches de praticiens créées par {{ legal.brandName }}</h2>
    <p>
      {{ legal.brandName }} peut présenter dans son annuaire des fiches de praticiens créées à partir d'informations
      professionnelles accessibles publiquement ou transmises par le praticien (nom, spécialités, adresse et téléphone
      professionnels). La source est indiquée sur la fiche lorsqu'elle existe.
    </p>
    <p>
      Ces fiches ne permettent pas la prise de rendez-vous en ligne tant que le praticien n'a pas revendiqué sa fiche.
      Les informations affichées sont celles que le praticien rend lui-même publiques dans le cadre de son activité
      professionnelle.
    </p>
    <p>
      <strong>Vous êtes concerné par une fiche ?</strong> Vous pouvez à tout moment demander sa correction ou son retrait,
      ou vous opposer à son affichage, en écrivant à
      <a :href="`mailto:${legal.contactEmail}`">{{ legal.contactEmail }}</a> en indiquant l'adresse de la fiche.
      Nous répondons sans retard injustifié et au plus tard dans un délai d'un mois. La fiche est retirée de l'annuaire
      et des moteurs de recherche dès la prise en compte de la demande.
    </p>
    <p>
      Vous pouvez également revendiquer votre fiche depuis celle-ci : après vérification par l'équipe {{ legal.brandName }},
      vous en devenez le gestionnaire et pouvez la compléter.
    </p>

    <h2>Demandes de rendez-vous auprès de praticiens non inscrits</h2>
    <p>
      Sur la fiche d'un praticien qui n'est pas encore inscrit sur {{ legal.brandName }}, un patient connecté peut
      envoyer une demande de rendez-vous. Cette demande n'est pas un rendez-vous confirmé : le praticien doit l'accepter.
    </p>
    <p>
      <strong>Pour les patients.</strong> La finalité est de transmettre votre demande au praticien. La base légale est
      l'exécution du service que vous demandez ; le motif, facultatif et pouvant révéler des informations de santé,
      n'est transmis qu'avec votre consentement explicite. Votre nom et prénom, vos disponibilités et votre motif ne sont
      communiqués au praticien qu'une fois qu'il a rejoint {{ legal.brandName }} et que sa fiche lui est rattachée. Le
      motif est effacé à la clôture de la demande (acceptation, refus, expiration ou annulation), et la demande est
      supprimée 90 jours après sa clôture. Les demandes sont aussi supprimées avec votre compte.
    </p>
    <p>
      <strong>Pour les praticiens répertoriés.</strong> Lorsqu'une demande est envoyée sur votre fiche,
      {{ legal.brandName }} peut vous adresser un e-mail d'invitation à votre adresse professionnelle publique, pour vous
      proposer de rejoindre {{ legal.brandName }} et de répondre. Cet envoi repose sur notre intérêt légitime (article
      6.1.f du RGPD) et ne contient aucune donnée du patient (ni nom, ni motif). Vous pouvez vous y opposer à tout moment
      par le lien « Ne plus recevoir ces e-mails » présent dans chaque e-mail, ou en écrivant à
      <a :href="`mailto:${legal.contactEmail}`">{{ legal.contactEmail }}</a>.
    </p>

    <h2>Mesure d'audience et statistiques d'usage</h2>
    <p>
      La fréquentation du site est mesurée avec Umami, un logiciel libre installé sur le serveur de
      {{ legal.brandName }} : ces données ne sont transmises à aucun tiers et servent uniquement à produire des
      statistiques. La mesure ne dépose aucun cookie, n'enregistre pas les paramètres des adresses visitées (à
      l'exception des codes de campagne « utm » qui indiquent d'où provient un lien, par exemple une newsletter) et
      respecte le signal « Do Not Track » de votre navigateur. Elle compte aussi les étapes de la recherche d'un
      praticien et de la réservation (spécialité choisie dans la liste, mode de consultation), jamais le texte que vous
      saisissez, ainsi que la vitesse d'affichage des pages. Votre adresse IP sert seulement à déduire le pays et la
      ville, et à calculer un identifiant de visite renouvelé chaque mois ; elle n'est pas conservée. Les requêtes de
      mesure transitent par notre hébergeur, {{ legal.hostName }}, avant d'atteindre notre serveur.
    </p>
    <AudienceOptOut />
    <p>
      Lorsque vous êtes connecté, nos serveurs enregistrent aussi certaines actions (création de compte, connexion,
      prise ou annulation d'un rendez-vous, envoi d'un message à l'assistant virtuel, limite quotidienne de messages
      atteinte, revendication d'une fiche, suppression du compte ; pour les praticiens : ajout de prestations et
      d'horaires, confirmation et suivi des rendez-vous), afin de comprendre l'usage du service et de l'améliorer. Elles sont associées à un identifiant pseudonymisé, calculé à partir de votre compte, qui ne contient
      ni votre email ni votre nom. Ces statistiques ne contiennent jamais le contenu de vos messages, vos symptômes ni
      le motif de vos rendez-vous. Elles sont conservées 13 mois au plus et supprimées lorsque vous supprimez votre
      compte. Aucun cookie ni traceur n'est utilisé dans votre navigateur pour ce suivi. Vous pouvez vous y opposer à
      tout moment depuis <NuxtLink to="/mon-compte">Mon compte</NuxtLink> (rubrique « Statistiques d'usage ») : plus
      aucune action n'est alors enregistrée et celles déjà conservées sont effacées. Vous pouvez aussi écrire à
      <a :href="`mailto:${legal.contactEmail}`">{{ legal.contactEmail }}</a>.
    </p>

    <h2>Destinataires et sous-traitants</h2>
    <ul>
      <li>Google (Gemini) : génération des réponses de l'assistant virtuel.</li>
      <li>{{ legal.hostName }} : hébergement du site et relais des requêtes de mesure d'audience vers notre serveur.</li>
      <li>Base Adresse Nationale (data.gouv.fr) : saisie assistée de l'adresse du cabinet à l'inscription des praticiens, via notre serveur (seule l'adresse tapée est transmise).</li>
      <li>OpenStreetMap (fonds de carte) : l'affichage des cartes (fiche d'un praticien, résultats de recherche) charge des images de carte depuis les serveurs d'OpenStreetMap, qui reçoivent alors l'adresse IP de votre navigateur et la zone affichée. Aucun compte ni donnée personnelle n'est transmis.</li>
      <li>Service de notification de votre navigateur (Google, Apple ou Mozilla selon le navigateur) : si vous activez les notifications, un identifiant technique d'abonnement est transmis à ce service pour acheminer les messages. Les notifications ne contiennent ni nom, ni spécialité, ni motif de rendez-vous. Vous pouvez les désactiver à tout moment depuis votre compte ; elles sont aussi retirées à la déconnexion.</li>
      <li>{{ legal.backHostName }} (France) : hébergement de l'API et de la base de données (comptes, rendez-vous, fiches, authentification, mesure d'audience et statistiques d'usage).</li>
    </ul>
    <p>
      Vos données ne sont pas vendues. Si un sous-traitant est situé hors de l'Union européenne, le transfert est
      encadré par des garanties appropriées (clauses contractuelles types ou décision d'adéquation).
    </p>

    <h2>Cookies</h2>
    <p>
      {{ legal.brandName }} utilise uniquement des cookies strictement nécessaires au fonctionnement du service
      (authentification et maintien de votre session). Ils ne nécessitent pas de consentement. La mesure d'audience
      n'utilise ni cookie ni identifiant stocké sur votre appareil, et produit uniquement des statistiques anonymes,
      sans recoupement entre sites ; seul votre choix de la désactiver est mémorisé dans votre navigateur. Aucun cookie
      publicitaire n'est déposé.
    </p>

    <h2>Vos droits</h2>
    <p>
      Vous disposez des droits d'accès, de rectification, d'effacement, d'opposition, de limitation, de portabilité,
      ainsi que du droit de retirer votre consentement et de définir des directives post-mortem. Pour les exercer,
      écrivez à <a :href="`mailto:${legal.contactEmail}`">{{ legal.contactEmail }}</a>. Nous répondons dans un délai d'un mois.
    </p>
    <p>
      Pour les praticiens dont une fiche est publiée : droit d'accès, de rectification, d'effacement et d'opposition,
      exercés par email à <a :href="`mailto:${legal.contactEmail}`">{{ legal.contactEmail }}</a>
      (voir « Fiches de praticiens créées par {{ legal.brandName }} »).
    </p>
    <p>
      Si vous estimez que vos droits ne sont pas respectés, vous pouvez introduire une réclamation auprès de la CNIL :
      <a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer">www.cnil.fr</a>.
    </p>

    <h2>Sécurité</h2>
    <p>
      Nous mettons en œuvre des mesures techniques et organisationnelles adaptées pour protéger vos données
      (chiffrement des échanges, mots de passe protégés, accès restreints).
    </p>

    <h2>Modification de la politique</h2>
    <p>Cette politique peut évoluer. La date de dernière mise à jour figure en haut de cette page.</p>
  </LegalPage>
</template>

<script setup>
import { legal } from '~/data/legal'

useSeoMeta({
  title: 'Politique de confidentialité — Léya',
  description: 'Comment Léya collecte, utilise et protège vos données personnelles, y compris celles échangées avec l\'assistant virtuel.',
})
useWebPageSchema({ name: "Politique de confidentialité", description: 'Comment Léya collecte, utilise et protège vos données personnelles, y compris celles échangées avec l\'assistant virtuel.', breadcrumbs: [{ name: "Politique de confidentialité", path: '/politique-de-confidentialite' }] })
</script>
