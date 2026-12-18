export const languages = {
  fr: "Français",
  en: "English",
};

export const defaultLang = "fr";

export const ui = {
  fr: {
    "nav.home": "Accueil",
    "nav.journey": "Parcours",
    "nav.projects": "Projets",
    "nav.contact": "Contact",
    "nav.cv": "CV (PDF)",
    "nav.portal": "Portail",
    "home.welcome": "Stage 4 mois · Dès mars 2027",
    "home.subtitle": "Élève-Ingénieur Informatique — Développement Logiciel & Data",
    "contact.title": "Échangeons ensemble",
    "contact.submit": "Envoyer le message",
    "projects.title": "Projets & Travaux",
    "project.more": "Plus d'infos",
    "project.close": "Fermer",
    "journey.title": "Mon Parcours",
    "footer.rights": "Tous droits réservés",
    "footer.legal": "Mentions légales",
    "footer.contact": "Contact",
  },
  en: {
    "nav.home": "Home",
    "nav.journey": "Journey",
    "nav.projects": "Projects",
    "nav.contact": "Contact",
    "nav.cv": "Resume (PDF)",
    "nav.portal": "Portal",
    "home.welcome": "4-Month Internship · From March 2027",
    "home.subtitle": "CS Engineering Student — Software Development & Data",
    "contact.title": "Let's Connect",
    "contact.submit": "Send Message",
    "projects.title": "Projects & Work",
    "project.more": "More Info",
    "project.close": "Close",
    "journey.title": "My Journey",
    "footer.rights": "All rights reserved",
    "footer.legal": "Legal",
    "footer.contact": "Contact",
  },
} as const;

export function useTranslations(lang: keyof typeof ui) {
  return function t(key: keyof (typeof ui)[typeof defaultLang]) {
    return ui[lang][key] || ui[defaultLang][key];
  };
}
