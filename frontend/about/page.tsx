"use client";

import { useEffect, useState } from "react";
import { ContactSection } from "./components/ContactSection";
import { ExperienceSection } from "./components/ExperienceSection";
import { RealisationsSection } from "./components/RealisationsSection";
import { SkillsSection } from "./components/SkillsSection";
import { useLanguage } from "@/app/i18n/LanguageProvider";
import { apiFetch } from "@/lib/api";
import {
  isCreativeCategory,
  localCategories,
  localCompetences,
  localProjects,
  toProjects,
  withCvCompetences,
  type ApiCategory,
  type ApiCompetence,
  type ApiProject,
} from "@/lib/portfolioData";

const INTERNSHIPS = 2;

const computeStats = (
  projects: ApiProject[],
  categories: ApiCategory[],
  competences: ApiCompetence[],
) => [
  projects.length,
  toProjects(projects, categories).filter((project) =>
    isCreativeCategory(project.category),
  ).length,
  withCvCompetences(competences).length,
  INTERNSHIPS,
];

export default function Container() {
  return (
    <section id="about" className="scroll-mt-20 bg-black py-20 text-white">
      <About />
    </section>
  );
}

function About() {
  const { t } = useLanguage();
  const statLabels = [
    t.about.completed,
    t.about.creative,
    t.about.skills,
    t.about.experience,
  ];
  const [stats, setStats] = useState(() =>
    computeStats(localProjects, localCategories, localCompetences),
  );

  useEffect(() => {
    const refreshStats = async () => {
      try {
        const [projects, categories, competences] = await Promise.all([
          apiFetch<ApiProject[]>("Projet"),
          apiFetch<ApiCategory[]>("Categories"),
          apiFetch<ApiCompetence[]>("Competences"),
        ]);

        if (
          Array.isArray(projects) &&
          Array.isArray(categories) &&
          Array.isArray(competences) &&
          projects.length > 0
        ) {
          setStats(computeStats(projects, categories, competences));
        }
      } catch {
        // API indisponible : on garde les données locales.
      }
    };

    refreshStats();
  }, []);

  return (
    <>
      <div className="mx-auto max-w-300 px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <div className="mb-4 flex items-center gap-2">
            <span className="h-0.5 w-8 bg-red-500" />
            <span className="font-mono text-sm text-red-500">
              {t.about.eyebrow}
            </span>
          </div>
        </div>

        <div className="grid items-center gap-10 lg:grid-cols-[1.3fr_0.7fr]">
          <div className="space-y-6">
            <h2 className="text-4xl font-extrabold leading-tight md:text-5xl">
              {t.about.title} <span className="text-red-500">{t.about.highlight}</span>
            </h2>

            <div className="space-y-4 text-lg leading-relaxed text-gray-400">
              <p>{t.about.first}</p>
              <p>{t.about.second}</p>
            </div>
          </div>

          <div className="grid gap-4 grid-cols-2">
            {stats.map((stat, index) => (
              <div
                key={statLabels[index]}
                className="rounded-2xl border border-gray-700 bg-white/5 p-5 shadow-[0_10px_30px_rgba(0,0,0,0.2)]"
              >
                <div className="text-4xl font-extrabold text-red-500 md:text-5xl">
                  {stat}
                </div>
                <div className="mt-2 text-sm text-gray-300">
                  {statLabels[index]}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <ExperienceSection />

      <div className="mt-20 space-y-6 bg-gray-950 py-20">
        <div className="mx-auto max-w-300 px-4 sm:px-6 lg:px-8">
          <div className="mb-4 flex items-center gap-2">
            <span className="h-0.5 w-8 bg-red-500" />
            <span className="font-mono text-sm text-red-500">
              {t.about.skillsEyebrow}
            </span>
          </div>
          <h2 className="text-4xl font-extrabold leading-tight md:text-5xl">
            {t.about.skillsTitle}
          </h2>
          <p className="space-y-4 text-lg leading-relaxed text-gray-300">
            {t.about.skillsDescription}
          </p>
          <div>
            <SkillsSection />
          </div>
        </div>
      </div>

      <div className="bg-black">
        <RealisationsSection />
      </div>

      <div className="bg-black">
        <ContactSection />
      </div>
    </>
  );
}
