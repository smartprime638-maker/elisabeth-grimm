// Adresse qui reçoit les demandes, affichée dans le footer
export const CONTACT_EMAIL = "elisabethgrimm323@gmail.com";

// Clé publique Web3Forms (alias de l'adresse e-mail, non secrète)
export const WEB3FORMS_KEY = "eda294c7-b131-4286-a022-66426ea8b09c";

// Secours : ouvre la messagerie si l'envoi automatique échoue
export function mailtoLink(subject: string, body: string) {
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}