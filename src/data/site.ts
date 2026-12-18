// Numéro au format international, sans + ni espaces (ex. 22997000000)
export const WHATSAPP_NUMBER = "33745398464";

export function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  // Adresse e-mail affichée dans le footer (laisse vide pour ne rien afficher)
}

// Adresse e-mail affichée dans le footer (laisse vide pour ne rien afficher)
export const CONTACT_EMAIL = "";