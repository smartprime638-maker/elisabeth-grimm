// Adresse qui reçoit les demandes, affichée dans le footer
export const CONTACT_EMAIL = "elisabethgrimm14@gmail.com";

// Clé publique Web3Forms (alias de l'adresse e-mail, non secrète)
export const WEB3FORMS_KEY = "e4426d33-2c7d-44d3-b3fe-f47217ddabba";

// Secours : ouvre la messagerie si l'envoi automatique échoue
export function mailtoLink(subject: string, body: string) {
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}