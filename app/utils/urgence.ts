// Filet de sécurité : certains mots d'alerte reçoivent une réponse fixe, sans appel au modèle d'IA.
// La liste est volontairement courte ; la consigne donnée au modèle couvre les autres situations.
const DETRESSE = [
  /suicid/, /envie de mourir/, /(veux|vais) mourir/, /en finir avec (la|ma) vie/,
  /me (tuer|suicider)/, /me faire du mal/, /mettre fin a (mes jours|ma vie)/,
]
const VITALE = [
  /(douleur|serrement|oppression)[^.!?]{0,30}(poitrine|thoracique|coeur)/, /ne respire plus/, /(n'arrive|arrive) (plus )?a respirer/,
  /(perdu|perte de) connaissance/, /inconscient/, /overdose/, /avale (trop|toute une boite)/, /saigne (beaucoup|abondamment)/,
  /paralysie|visage paralyse/,
]

const normaliser = (texte: string) => texte.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/œ/g, 'oe').replace(/’/g, "'")

export function reponseUrgence(message: string): string | null {
  const texte = normaliser(message)
  if (DETRESSE.some(r => r.test(texte))) {
    return 'Appelez le 15 (SAMU) ou le 112 si vous êtes en danger maintenant. Le 3114, numéro national de prévention du suicide, répond gratuitement, jour et nuit.\n\nCe que vous ressentez compte et vous n’avez pas à traverser cela sans aide. Je ne suis pas en mesure de vous accompagner sur ce point : parlez-en tout de suite à l’un de ces services ou à un proche.'
  }
  if (VITALE.some(r => r.test(texte))) {
    return 'Appelez le 15 (SAMU) ou le 112 tout de suite.\n\nCe que vous décrivez peut être une urgence médicale. N’attendez pas et ne prenez pas de remède avant d’avoir eu un médecin.'
  }
  return null
}
