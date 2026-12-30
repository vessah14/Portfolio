'use client';

import { useRef, useState } from "react";
import Image from "next/image";

import type { Project } from "@/data/about";
import { useLanguage } from "@/app/i18n/LanguageProvider";

function renderDescription(text: string) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, index) =>
    part.startsWith("**") && part.endsWith("**") && part.length > 4 ? (
      <strong key={index} className="font-semibold text-gray-200">
        {part.slice(2, -2)}
      </strong>
    ) : (
      part
    ),
  );
}

const DESCRIPTION_EXPAND_THRESHOLD = 160;

export function ProjectCard({ project }: { project: Project }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false);
  const { t } = useLanguage();

  const visibleTags = project.tags.slice(0, 3);
  const remaining = project.tags.length - visibleTags.length;
  const isDesignGraphic = project.category === "Design Graphique";
  const isMobileProject = project.category === "Développement Mobile";
  const hasProjectLink =
    Boolean(project.lien) && !isDesignGraphic && !isMobileProject;
  const hasImage = Boolean(project.image);
  const isLongDescription =
    project.description.length > DESCRIPTION_EXPAND_THRESHOLD;

  return (
    <>
      <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-gray-800 bg-gray-900 transition-colors hover:border-gray-700">
        <button
          type="button"
          onClick={() => dialogRef.current?.showModal()}
          className="relative block h-48 w-full shrink-0 overflow-hidden"
          aria-label={`${t.projects.viewImage} ${project.title}`}
          disabled={!hasImage}
        >
          {hasImage ? (
            <Image
              src={project.image!}
              alt={project.title}
              width={800}
              height={600}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gray-800 text-sm text-gray-400">
              {t.projects.noImage}
            </div>
          )}
          {project.category && (
            <span className="absolute left-3 top-3 rounded-full bg-black/60 px-3 py-1 text-xs font-medium text-sky-400 backdrop-blur-sm">
              {project.category}
            </span>
          )}
        </button>

        <div className="flex flex-1 flex-col p-5">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-white">{project.title}</h3>
            {project.year && <span className="text-sm text-gray-400">{project.year}</span>}
          </div>

          <p
            className={`mt-2 whitespace-pre-line text-sm leading-relaxed text-gray-400 ${
              isDescriptionExpanded ? "" : "line-clamp-4"
            }`}
          >
            {renderDescription(project.description)}
          </p>

          {isLongDescription && (
            <button
              type="button"
              onClick={() => setIsDescriptionExpanded((expanded) => !expanded)}
              className="mt-1 self-start text-xs font-medium text-gray-400 underline-offset-2 hover:text-gray-200 hover:underline"
            >
              {isDescriptionExpanded ? t.projects.readLess : t.projects.readMore}
            </button>
          )}

          {visibleTags.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {visibleTags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-gray-800 px-2.5 py-1 text-xs text-gray-300"
                >
                  {tag}
                </span>
              ))}
              {remaining > 0 && (
                <span className="rounded-md bg-gray-800 px-2.5 py-1 text-xs text-gray-300">
                  +{remaining}
                </span>
              )}
            </div>
          )}

          <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-4">
            {hasProjectLink && (
              <a
                href={project.lien}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm font-medium text-red-400 hover:text-red-300"
              >
                {t.projects.viewSite} →
              </a>
            )}

            {!hasProjectLink && !isMobileProject && (
              <button
                type="button"
                onClick={() => dialogRef.current?.showModal()}
                className="inline-flex items-center gap-1 text-sm font-medium text-red-400 hover:text-red-300 disabled:cursor-not-allowed disabled:opacity-50"
                disabled={!hasImage}
              >
                {isDesignGraphic ? t.projects.viewDetail : t.projects.viewDetails} →
              </button>
            )}

          </div>
        </div>
      </div>

      {hasImage && (
        <dialog
          ref={dialogRef}
          aria-label={project.title}
          onClick={(event) =>
            event.target === event.currentTarget && event.currentTarget.close()
          }
          className="m-auto w-[calc(100%-2rem)] max-w-4xl rounded-2xl border border-gray-700 bg-gray-950 backdrop:bg-black/85"
        >
          <div className="relative p-3">
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="absolute right-3 top-3 z-10 rounded-full bg-black/70 px-3 py-1 text-sm font-medium text-white hover:bg-black"
            >
              {t.projects.close}
            </button>

            <Image
              src={project.image!}
              alt={project.title}
              width={1400}
              height={1000}
              className="max-h-[80vh] w-full rounded-xl object-contain"
            />
          </div>
        </dialog>
      )}
    </>
  );
}
