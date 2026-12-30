"use client";

import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { useLanguage } from "@/app/i18n/LanguageProvider";
import { WHATSAPP_NUMBER } from "@/data/about";
import {
  CALL_PHONE,
  creationSiteCopy,
  showcasedProjects,
} from "@/data/creationSite";
import { trackWhatsAppClick } from "@/lib/googleAds";
import { localProjects } from "@/lib/portfolioData";

const container = "mx-auto max-w-300 px-4 sm:px-6 lg:px-8";
const heading =
  "text-3xl font-extrabold leading-tight text-balance md:text-5xl";

function WhatsAppButton({
  label,
  message,
  className = "",
}: {
  label: string;
  message: string;
  className?: string;
}) {
  return (
    <a
      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`}
      target="_blank"
      rel="noopener noreferrer"
      onClick={trackWhatsAppClick}
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 font-semibold text-black transition-colors hover:bg-[#4be083] ${className}`}
    >
      <MessageCircle className="h-5 w-5" aria-hidden="true" />
      {label}
    </a>
  );
}

export function CreationSiteContent() {
  const { language } = useLanguage();
  const copy = creationSiteCopy[language];

  return (
    <main className="bg-black text-white">
      <section className={`${container} py-10 md:py-20`}>
        <div className="grid items-center gap-12 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <h1 className="text-4xl font-extrabold leading-tight text-balance md:text-6xl">
              {copy.title}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-gray-300">
              {copy.intro}
            </p>
            <WhatsAppButton
              label={copy.cta}
              message={copy.message}
              className="mt-7"
            />
          </div>
          <Image
            src="/photo.png"
            alt={copy.photoAlt}
            width={400}
            height={400}
            className="hidden aspect-square w-full max-w-90 justify-self-end rounded-3xl border border-gray-800 object-cover lg:block"
          />
        </div>
      </section>

      <section className="bg-gray-950 py-16 md:py-20">
        <div className={container}>
          <h2 className={heading}>{copy.servicesTitle}</h2>
          <ul className="mt-8 grid gap-x-10 gap-y-8 md:grid-cols-3">
            {copy.services.map((service) => (
              <li key={service.title} className="border-t border-red-500 pt-5">
                <h3 className="text-xl font-bold">{service.title}</h3>
                <p className="mt-2 leading-relaxed text-gray-300">
                  {service.text}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`${container} py-16 md:py-20`}>
        <h2 className={heading}>{copy.projectsTitle}</h2>
        <p className="mt-3 text-lg text-gray-300">{copy.projectsIntro}</p>
        <ul className="mt-8 grid gap-6 md:grid-cols-3">
          {showcasedProjects.map(({ key, id }) => {
            const project = localProjects.find((item) => item.id === id);
            const text = copy.projects[key];

            return (
              <li
                key={id}
                className="flex flex-col overflow-hidden rounded-2xl border border-gray-800 bg-gray-900"
              >
                {project?.photo_Url && (
                  <Image
                    src={project.photo_Url}
                    alt={text.title}
                    width={800}
                    height={450}
                    sizes="(min-width: 1200px) 380px, (min-width: 768px) 33vw, 100vw"
                    className="aspect-video w-full object-cover object-top"
                  />
                )}
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-lg font-bold">{text.title}</h3>
                  <p className="mt-2 leading-relaxed text-gray-300">
                    {text.text}
                  </p>
                  {project?.lien && (
                    <a
                      href={project.lien}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${copy.viewSite} : ${text.title} (${copy.newTab})`}
                      className="mt-auto inline-flex min-h-11 items-end self-start pt-4 font-medium text-red-400 underline underline-offset-4 hover:text-red-300"
                    >
                      {copy.viewSite}
                    </a>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="bg-gray-950 py-16 md:py-20">
        <div className={container}>
          <h2 className={heading}>{copy.offerTitle}</h2>
          <dl className="mt-8 grid gap-8 md:grid-cols-3">
            <div>
              <dt className="text-gray-400">{copy.priceLabel}</dt>
              <dd className="mt-1 text-3xl font-extrabold">{copy.price}</dd>
              <dd className="mt-2 text-gray-300">{copy.priceNote}</dd>
            </div>
            <div>
              <dt className="text-gray-400">{copy.delayLabel}</dt>
              <dd className="mt-1 text-3xl font-extrabold">{copy.delay}</dd>
              <dd className="mt-2 text-gray-300">{copy.delayNote}</dd>
            </div>
            <div>
              <dt className="text-gray-400">{copy.includedLabel}</dt>
              <dd className="mt-2">
                <ul className="list-disc space-y-1 pl-5 marker:text-red-500">
                  {copy.included.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </dd>
              <dd className="mt-4 text-gray-300">{copy.notIncluded}</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className={`${container} py-16 md:py-20`}>
        <h2 className={heading}>{copy.stepsTitle}</h2>
        <ol className="mt-8 grid gap-8 md:grid-cols-4">
          {copy.steps.map((step, index) => (
            <li key={step.title}>
              <span
                className="flex h-10 w-10 items-center justify-center rounded-full bg-red-600 font-bold"
                aria-hidden="true"
              >
                {index + 1}
              </span>
              <h3 className="mt-4 text-lg font-bold">{step.title}</h3>
              <p className="mt-2 leading-relaxed text-gray-300">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-gray-950 py-16 md:py-20">
        <div className={container}>
          <h2 className={heading}>{copy.faqTitle}</h2>
          <div className="mt-8 max-w-3xl divide-y divide-gray-800 border-y border-gray-800">
            {copy.faq.map((item) => (
              <details key={item.question}>
                <summary className="cursor-pointer py-5 text-lg font-semibold marker:text-red-500">
                  {item.question}
                </summary>
                <p className="pb-5 leading-relaxed text-gray-300">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className={`${container} py-16 text-center md:py-24`}>
        <h2 className={heading}>{copy.finalTitle}</h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-gray-300">
          {copy.finalText}
        </p>
        <WhatsAppButton
          label={copy.cta}
          message={copy.message}
          className="mt-7"
        />
        <p className="mt-6 text-gray-300">
          {copy.call}{" "}
          <a
            href={`tel:${CALL_PHONE}`}
            className="inline-block py-2 font-semibold whitespace-nowrap text-white underline underline-offset-4"
          >
            +237 6 73 05 42 60
          </a>
        </p>
      </section>

      {/* Collé en bas de l'écran, il s'arrête au-dessus du pied de page. */}
      <div className="sticky bottom-0 z-30 border-t border-gray-800 bg-black p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden">
        <WhatsAppButton
          label={copy.cta}
          message={copy.message}
          className="w-full"
        />
      </div>
    </main>
  );
}
