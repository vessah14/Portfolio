import type { Project } from "@/data/about";

export type ApiProject = {
  id: string;
  titre: string;
  description: string;
  photo_Url: string | null;
  categorieId: string;
  lien: string | null;
  apkUrl?: string | null;
  create_at: string;
};

export type ApiCategory = { id: string; nom: string };

export type ApiCompetence = {
  id: string;
  nom: string;
  niveau: string;
  progression: number;
};

const WEB = "c043a82a-f379-430e-9eac-c4efb12590a6";
const GRAPHIC = "63103686-7ad1-4ba0-861a-5e423831bfc1";
const IMAGES = "https://res.cloudinary.com/qbgeob44/image/upload";

// Copie locale des données de l'API : elle s'affiche immédiatement, sans
// attendre le réveil du backend Render. L'API la remplace dès qu'elle répond.
export const localCategories: ApiCategory[] = [
  { id: WEB, nom: "Developpement_web" },
  { id: GRAPHIC, nom: "Design_graphique" },
];

export const localProjects: ApiProject[] = [
  {
    id: "01a2c691-550c-75f1-967d-22f0f278b1f7",
    titre: "Site vitrine de vente de voitures",
    description:
      "Conception d'une plateforme web moderne dédiée à la vente de véhicules d'occasion. Elle propose une expérience immersive avec visualisation 3D interactive, catalogue automobile",
    photo_Url: `${IMAGES}/v1798627741/portfolio/projects/Screenshot_1_bjvr7j.png`,
    categorieId: WEB,
    lien: "https://onix-maquette.vercel.app/",
    create_at: "2026-12-30T10:49:02Z",
  },
  {
    id: "01a13ada-d450-7641-ac81-3b34342b666c",
    titre: "IMMO PILOT",
    description:
      "**IMMO PILOT** est une application SaaS de gestion immobilière qui permet aux propriétaires de gérer leurs immeubles, suivre leurs locataires, contrôler les paiements de loyers et consulter leurs revenus depuis un tableau de bord intuitif.\r\n\r\n**Technologies :** Next.js, ASP.NET Core, Entity Framework Core, Brevo et simulateur de paiement Campay.",
    photo_Url: `${IMAGES}/v1791988781/portfolio/projects/Screenshot_1_soknnl.png`,
    categorieId: WEB,
    lien: "https://immopilot-mu.vercel.app",
    create_at: "2026-10-14T14:39:42Z",
  },
  {
    id: "01a089fa-ee30-76a5-a0fd-5bf22544877f",
    titre: "Site vitrine de restaurant",
    description: "Un site vitrine qui présente un restaurant et ses activités.",
    photo_Url: `${IMAGES}/v1789021317/portfolio/projects/Screenshot_1_dn667o.png`,
    categorieId: WEB,
    lien: "https://public-site-orcin-delta.vercel.app/",
    create_at: "2026-09-10T06:21:58Z",
  },
  {
    id: "01a09080-a28f-7e18-b8b8-4ec12a490604",
    titre: "Affiche de présentation de services",
    description: "Affiche de présentation des services de VNAtech.",
    photo_Url: `${IMAGES}/v1789130742/portfolio/projects/presentation_service_ii845p.png`,
    categorieId: GRAPHIC,
    lien: null,
    create_at: "2026-09-11T12:45:44Z",
  },
  {
    id: "01a08f28-15d0-79ff-b623-c2a7401eaf4c",
    titre: "Affiche publicitaire",
    description: "Affiche pour une présentation de service.",
    photo_Url: `${IMAGES}/v1789108162/portfolio/projects/exo2_g49jz6.png`,
    categorieId: GRAPHIC,
    lien: null,
    create_at: "2026-09-11T06:29:24Z",
  },
  {
    id: "01a08f23-4099-703c-b4b4-3fbe7310a8aa",
    titre: "Affiche publicitaire",
    description: "Affiche pour un petit fast-food du quartier.",
    photo_Url: `${IMAGES}/v1789107845/portfolio/projects/exo1_m1o995.png`,
    categorieId: GRAPHIC,
    lien: null,
    create_at: "2026-09-11T06:24:07Z",
  },
];

export const localCompetences: ApiCompetence[] = [
  { id: "reactjs", nom: "React.js", niveau: "Avancé", progression: 66 },
  { id: "nextjs", nom: "Next.js", niveau: "Intermédiaire", progression: 53 },
  { id: "angularjs", nom: "AngularJS", niveau: "Intermédiaire", progression: 46 },
  { id: "react-native", nom: "React Native", niveau: "Intermédiaire", progression: 46 },
  { id: "aspnet", nom: "ASP.NET Core", niveau: "Intermédiaire", progression: 54 },
  { id: "photoshop", nom: "Photoshop", niveau: "Intermédiaire", progression: 58 },
  { id: "figma", nom: "Figma", niveau: "Intermédiaire", progression: 56 },
];

// Corrige les textes encore mal orthographiés en base. Une fois un texte
// corrigé dans l'administration, sa ligne ici ne sert plus et peut être retirée.
const textFixes: Record<string, string> = {
  IMMOPILOT: "IMMO PILOT",
  "Site de vitrine de vente de voiture": "Site vitrine de vente de voitures",
  "Affihce publicitaire": "Affiche publicitaire",
  "Affiche de presentation de service": "Affiche de présentation de services",
  "Ici ses une affiche pour la présentation des service de VNAtech":
    "Affiche de présentation des services de VNAtech.",
  "C'est une affiche pour une présentation de service":
    "Affiche pour une présentation de service.",
  "C'est une affiche pour un petit fastfood du quartier":
    "Affiche pour un petit fast-food du quartier.",
  "ici il s'agit d'un site vitrine qui présente un restaurant et ses activité":
    "Un site vitrine qui présente un restaurant et ses activités.",
  Reactjs: "React.js",
  Nextjs: "Next.js",
  "Angular js": "AngularJS",
  "React native": "React Native",
  "Asp.net": "ASP.NET Core",
  photoshop: "Photoshop",
};

export const fixText = (value: string) => textFixes[value.trim()] ?? value.trim();

// Compétences du CV absentes de la base : sans niveau tant qu'elles ne sont pas
// saisies dans l'administration, dont la version prend alors le dessus.
const cvCompetences: ApiCompetence[] = [
  "JavaScript",
  "API REST",
  "SQL (MySQL, PostgreSQL)",
  "Git, GitHub",
].map((nom) => ({ id: nom, nom, niveau: "", progression: 0 }));

export function withCvCompetences(competences: ApiCompetence[]) {
  const names = new Set(
    competences.map(({ nom }) => fixText(nom).toLowerCase()),
  );

  return [
    ...competences,
    ...cvCompetences.filter(({ nom }) => !names.has(nom.toLowerCase())),
  ];
}

// Projets et stages où chaque compétence a servi, d'après le CV.
export const skillUsage: Record<string, string> = {
  "React.js": "CHENI.PROD",
  "Next.js": "IMMO PILOT",
  AngularJS: "ENICMAR",
  "ASP.NET Core": "CHENI.PROD, IMMO PILOT",
  "API REST": "CHENI.PROD",
};

export function normalizeCategoryName(value: string) {
  const map: Record<string, string> = {
    design_graphique: "Design Graphique",
    developpement_web: "Développement web",
    developpement_mobile: "Développement Mobile",
    ui_design: "UI Design",
    developpement: "Développement",
    design: "Design",
  };
  const normalized = value.trim();

  return (
    map[normalized.toLowerCase()] ??
    normalized
      .replace(/[_-]+/g, " ")
      .replace(/\s+/g, " ")
      .replace(/\b\w/g, (letter) => letter.toUpperCase())
  );
}

export const isCreativeCategory = (name: string) =>
  /design|graphique/i.test(name);

/** Convertit les données de l'API ; les projets de développement passent en premier. */
export function toProjects(
  apiProjects: ApiProject[],
  apiCategories: ApiCategory[],
): Project[] {
  const categoryNames = new Map(
    apiCategories.map((category) => [
      category.id,
      normalizeCategoryName(category.nom),
    ]),
  );

  return apiProjects
    .map((project) => {
      const year = new Date(project.create_at).getUTCFullYear();

      return {
        id: project.id,
        title: fixText(project.titre),
        year: Number.isNaN(year) ? null : year,
        category: categoryNames.get(project.categorieId) ?? "",
        description: fixText(project.description),
        image: project.photo_Url || undefined,
        lien: project.lien || undefined,
        apkUrl: project.apkUrl || undefined,
        tags: [],
      };
    })
    .sort(
      (a, b) =>
        Number(isCreativeCategory(a.category)) -
        Number(isCreativeCategory(b.category)),
    );
}
