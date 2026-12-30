"use client";

import { useLanguage } from "@/app/i18n/LanguageProvider";

export function ExperienceSection() {
  const { t } = useLanguage();

  return (
    <section
      id="experience"
      className="mx-auto mt-20 max-w-300 scroll-mt-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="mb-4 flex items-center gap-2">
        <span className="h-0.5 w-8 bg-red-500" />
        <span className="font-mono text-sm text-red-500">
          {t.experience.eyebrow}
        </span>
      </div>
      <h2 className="text-4xl font-extrabold leading-tight md:text-5xl">
        {t.experience.title}
      </h2>

      <ol className="mt-8 grid gap-6 md:grid-cols-2">
        {t.experience.items.map((item) => (
          <li
            key={item.company}
            className="rounded-2xl border border-gray-800 bg-gray-900 p-6"
          >
            <p className="text-sm text-gray-400">{item.period}</p>
            <h3 className="mt-1 text-xl font-bold text-white">
              {item.company}
            </h3>
            <p className="mt-1 text-sm font-medium text-red-400">
              {t.experience.role}
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-gray-300 marker:text-red-500">
              {item.tasks.map((task) => (
                <li key={task}>{task}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}
