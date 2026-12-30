"use client";

import { motion } from "motion/react";
import { useEffect, useState } from "react";

import type { Project } from "@/data/about";
import { ProjectCard } from "./ProjectCard";
import { useLanguage } from "@/app/i18n/LanguageProvider";
import { apiFetch } from "@/lib/api";
import {
  isCreativeCategory,
  localCategories,
  localProjects,
  toProjects,
  type ApiCategory,
  type ApiProject,
} from "@/lib/portfolioData";

export function RealisationsSection() {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState("");
  const [projects, setProjects] = useState<Project[]>(() =>
    toProjects(localProjects, localCategories),
  );

  useEffect(() => {
    const refreshProjects = async () => {
      try {
        const [apiProjects, apiCategories] = await Promise.all([
          apiFetch<ApiProject[]>("Projet"),
          apiFetch<ApiCategory[]>("Categories"),
        ]);

        if (
          Array.isArray(apiProjects) &&
          Array.isArray(apiCategories) &&
          apiProjects.length > 0
        ) {
          setProjects(toProjects(apiProjects, apiCategories));
        }
      } catch {
        // API indisponible : on garde les données locales.
      }
    };

    refreshProjects();
  }, []);

  // Seules les catégories qui contiennent au moins un projet ont un filtre.
  const categories = Array.from(
    new Set(projects.map((project) => project.category).filter(Boolean)),
  );

  const filteredProjects = activeCategory
    ? projects.filter((project) => project.category === activeCategory)
    : projects;

  const groups = [
    {
      title: t.projects.development,
      projects: filteredProjects.filter(
        (project) => !isCreativeCategory(project.category),
      ),
    },
    {
      title: t.projects.design,
      projects: filteredProjects.filter((project) =>
        isCreativeCategory(project.category),
      ),
    },
  ].filter((group) => group.projects.length > 0);

  return (
    <section id="projects" className="mx-auto max-w-300 scroll-mt-20 px-4 py-20 sm:px-6 lg:px-8">
      <div className="mb-4 flex items-center gap-2">
        <span className="h-0.5 w-8 bg-red-500" />
        <span className="font-mono text-sm text-red-500">
          {t.projects.eyebrow}
        </span>
      </div>
      <h2 className="text-4xl font-extrabold leading-tight text-white md:text-5xl">{t.projects.title}</h2>
      <p className="mt-3 max-w-2xl text-lg text-gray-400">{t.projects.description}</p>

      {categories.length > 0 && (
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            aria-pressed={activeCategory === ""}
            onClick={() => setActiveCategory("")}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              activeCategory === ""
                ? "bg-red-600 text-white"
                : "bg-gray-800 text-gray-300 hover:bg-gray-700"
            }`}
          >
            {t.projects.all}
          </button>
          {categories.map((category) => (
            <button
              type="button"
              key={category}
              aria-pressed={activeCategory === category}
              onClick={() => setActiveCategory(category)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                activeCategory === category
                  ? "bg-red-600 text-white"
                  : "bg-gray-800 text-gray-300 hover:bg-gray-700"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      )}

      {filteredProjects.length === 0 && (
        <p className="mt-8 text-gray-400">{t.projects.noProjects}</p>
      )}

      {groups.map((group) => (
        <div key={group.title} className="mt-12">
          <h3 className="text-2xl font-bold text-white">{group.title}</h3>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {group.projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </motion.div>
        </div>
      ))}
    </section>
  );
}
