"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { MotionConfig } from "motion/react";

export type Language = "fr" | "en";

const translations = {
  fr: {
    nav: { home: "Accueil", about: "À propos", projects: "Projets", contact: "Contact", cv: "Télécharger mon CV", switch: "Passer en anglais" },
    hero: { badge: "Développeur Full Stack junior · Disponible", hello: "Bonjour, je suis", description: "Développeur web à Douala, au Cameroun, et designer UI/UX. Je crée des sites et des applications avec React, Next.js et ASP.NET Core.", projects: "Voir mes projets", contact: "Me contacter", engineering: "Génie Logiciel" },
    about: { eyebrow: "01. À propos", title: "Développeur web", highlight: "Full Stack", first: "Je m’appelle Vessah Ndifon Ayatoulaye. Je suis développeur web Full Stack à Douala, diplômé d’un BTS en Génie Logiciel en 2026. En stage comme sur mes projets personnels, je travaille avec React.js, Next.js, JavaScript, ASP.NET Core et des API REST.", second: "J’ai participé à une application de gestion de parc automobile et à une plateforme de réservation de billets de voyage. J’ai aussi créé IMMO PILOT, un outil de gestion immobilière. Je cherche maintenant un stage ou un poste junior pour travailler sur des projets concrets et continuer à progresser.", completed: "Projets réalisés", creative: "Projets créatifs", skills: "Technologies et outils", experience: "Stages en entreprise", usedIn: "Utilisé dans :", tools: "Outils", skillsEyebrow: "03. Compétences", skillsTitle: "Mes technologies", skillsDescription: "Je développe côté frontend et côté backend. Je fais aussi du design UI/UX et du design graphique." },
    experience: {
      eyebrow: "02. Expérience",
      title: "Mes stages",
      role: "Développeur web (stage académique)",
      items: [
        {
          company: "ENICMAR",
          period: "2026 · 2 mois · Douala",
          tasks: [
            "Participation au développement full-stack d’une plateforme de réservation de tickets de voyage en ligne, avec AngularJS côté frontend.",
            "Développement de composants AngularJS pour la recherche de trajets et la gestion des réservations.",
          ],
        },
        {
          company: "CHENI.PROD",
          period: "2025 · 2 mois · Douala",
          tasks: [
            "Participation au développement full-stack d’une application de gestion de parc automobile avec React et ASP.NET (C#).",
            "Conception et implémentation d’API REST pour la gestion des véhicules, des chauffeurs et du suivi des trajets.",
            "Développement d’interfaces React pour suivre en temps réel la disponibilité et la maintenance des véhicules.",
          ],
        },
      ],
    },
    contact: { eyebrow: "05. Contact", title: "Travaillons ensemble", description: "Vous avez un projet, un stage ou un poste à proposer ? Écrivez-moi.", social: "Retrouvez-moi sur", name: "Votre nom", message: "Message", messagePlaceholder: "Décrivez votre projet ou votre demande...", sending: "Envoi...", send: "Envoyer le message", sent: "Message envoyé avec succès.", error: "Le message n'est pas parti. Réessayez, ou écrivez-moi à vessah14@gmail.com.", call: "Appeler", location: "Localisation" },
    projects: { eyebrow: "04. Projets", development: "Développement", design: "Design", title: "Mes réalisations", description: "Mes sites et applications web d’abord, mes affiches ensuite.", all: "Tous", noImage: "Aucune image disponible", noProjects: "Aucun projet enregistré pour le moment.", noSkills: "Aucune compétence enregistrée pour le moment.", viewImage: "Voir l'image de", viewSite: "Voir le site", viewDetail: "Voir le détail", viewDetails: "Voir les détails", downloadApk: "Télécharger l'APK", readMore: "Voir plus", readLess: "Voir moins", close: "Fermer la vue agrandie", other: "Autre" },
    levels: { Expert: "Expert", "Avancé": "Avancé", "Intermédiaire": "Intermédiaire" },
    footer: "VNAtech · Développement web et design à Douala", rights: "Tous droits réservés.",
    access: { title: "Accès réservé à l’administration", description: "Les formulaires d’authentification ne sont disponibles que dans la partie admin." },
  },
  en: {
    nav: { home: "Home", about: "About", projects: "Projects", contact: "Contact", cv: "Download my CV", switch: "Switch to French" },
    hero: { badge: "Junior Full Stack Developer · Available", hello: "Hello, I am", description: "Web developer in Douala, Cameroon, and UI/UX designer. I build websites and apps with React, Next.js and ASP.NET Core.", projects: "View my projects", contact: "Contact me", engineering: "Software Engineering" },
    about: { eyebrow: "01. About", title: "Full Stack", highlight: "Web Developer", first: "My name is Vessah Ndifon Ayatoulaye. I am a Full Stack web developer in Douala, and I earned a BTS in Software Engineering in 2026. In my internships and personal projects, I work with React.js, Next.js, JavaScript, ASP.NET Core and REST APIs.", second: "I contributed to a fleet management app and a travel ticket booking platform. I also built IMMO PILOT, a property management tool. I am now looking for an internship or a junior role where I can work on real projects and keep learning.", completed: "Completed projects", creative: "Creative projects", skills: "Technologies and tools", experience: "Internships", usedIn: "Used in:", tools: "Tools", skillsEyebrow: "03. Skills", skillsTitle: "My technologies", skillsDescription: "I work on both the frontend and the backend. I also do UI/UX and graphic design." },
    experience: {
      eyebrow: "02. Experience",
      title: "My internships",
      role: "Web developer (academic internship)",
      items: [
        {
          company: "ENICMAR",
          period: "2026 · 2 months · Douala",
          tasks: [
            "Contributed to the full-stack development of an online travel ticket booking platform, with AngularJS on the frontend.",
            "Built AngularJS components for trip search and booking management.",
          ],
        },
        {
          company: "CHENI.PROD",
          period: "2025 · 2 months · Douala",
          tasks: [
            "Contributed to the full-stack development of a fleet management application with React and ASP.NET (C#).",
            "Designed and implemented REST APIs for managing vehicles, drivers and trip tracking.",
            "Built React interfaces to track vehicle availability and maintenance in real time.",
          ],
        },
      ],
    },
    contact: { eyebrow: "05. Contact", title: "Let's work together", description: "Do you have a project, an internship or a job to offer? Write to me.", social: "Find me on", name: "Your name", message: "Message", messagePlaceholder: "Describe your project or request...", sending: "Sending...", send: "Send message", sent: "Message sent successfully.", error: "Your message was not sent. Try again, or email me at vessah14@gmail.com.", call: "Call", location: "Location" },
    projects: { eyebrow: "04. Projects", development: "Development", design: "Design", title: "My work", description: "My websites and web apps first, then my posters.", all: "All", noImage: "No image available", noProjects: "No project is registered yet.", noSkills: "No skill is registered yet.", viewImage: "View image of", viewSite: "View website", viewDetail: "View detail", viewDetails: "View details", downloadApk: "Download APK", readMore: "Read more", readLess: "Read less", close: "Close enlarged view", other: "Other" },
    levels: { Expert: "Expert", "Avancé": "Advanced", "Intermédiaire": "Intermediate" },
    footer: "VNAtech · Web development and design in Douala", rights: "All rights reserved.",
    access: { title: "Administration access only", description: "Authentication forms are only available in the admin application." },
  },
} as const;

type Translation = (typeof translations)[Language];
type LanguageContextValue = { language: Language; setLanguage: (language: Language) => void; t: Translation };
const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("fr");

  useEffect(() => {
    const savedLanguage = window.localStorage.getItem("vnatech-language");
    if (savedLanguage === "en" || savedLanguage === "fr") {
      queueMicrotask(() => setLanguage(savedLanguage));
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    window.localStorage.setItem("vnatech-language", language);
  }, [language]);

  const value = useMemo(() => ({ language, setLanguage, t: translations[language] }), [language]);
  return (
    <LanguageContext.Provider value={value}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used inside LanguageProvider.");
  return context;
}
