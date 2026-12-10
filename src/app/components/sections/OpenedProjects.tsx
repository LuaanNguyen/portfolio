"use client";

import { MdClose } from "react-icons/md";
import { CiGlobe } from "react-icons/ci";
import { IoPlayCircle } from "react-icons/io5";
import { useEffect, useId, useRef, useState } from "react";
import { FiChevronDown } from "react-icons/fi";
import type { ProjectsProps } from "../../page";
import { personalProjects, type personalProjectType } from "../../../../data/projects";
import Image from "../ui/ReadyImage";
import { TrackedLink } from "../analytics/TrackedLink";

type OpenedProjectsProps = ProjectsProps & { className?: string };

export default function OpenedProjects({ onSetExperienceSection, className = "" }: OpenedProjectsProps) {
  const [expandedIdx, setExpandedIdx] = useState<number | null>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const formattedDate = new Date().toLocaleDateString("en-US", { month: "long", year: "numeric" });

  useEffect(() => {
    if (!onSetExperienceSection) return;
    closeButton.current?.focus({ preventScroll: true });
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onSetExperienceSection();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onSetExperienceSection]);

  return (
    <section
      id="project"
      aria-label="Projects"
      className={`${className} min-w-0 col-span-1 row-span-2 col-start-2 row-start-1 animate-card-reveal [animation-delay:140ms] motion-reduce:animate-none xl:col-span-4 xl:row-span-6 xl:col-start-3 bg-spotify-light-dark rounded-xl overflow-hidden flex flex-col md:h-[800px]`}
    >
      <div className="sticky top-0 bg-spotify-light-dark z-10">
        <div className="flex justify-between items-center gap-3 px-5 py-4 md:px-6 bg-spotify-gray">
          <div className="flex min-w-0 flex-col gap-1.5">
            <h2 className="text-xl md:text-2xl font-bold">Projects</h2>
            <p className="flex items-center text-spotify-grey text-sm gap-1.5">
              <CiGlobe className="shrink-0 text-xl text-spotify-white" aria-hidden="true" />
              {personalProjects.length} completed projects • Updated {formattedDate}
            </p>
          </div>
          {onSetExperienceSection ? (
            <button
              ref={closeButton}
              type="button"
              className="shrink-0 p-3 md:hover:bg-[#282828] rounded-full transition-colors"
              onClick={onSetExperienceSection}
              aria-label="Close expanded projects view"
            >
              <MdClose className="text-2xl" aria-hidden="true" />
            </button>
          ) : null}
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 p-4 md:p-6 md:pt-2 md:overflow-y-auto">
        {personalProjects.map((project, idx) => (
          <ProjectCard
            key={project.title}
            project={project}
            isExpanded={expandedIdx === idx}
            onToggle={() => setExpandedIdx(expandedIdx === idx ? null : idx)}
          />
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ project, isExpanded, onToggle }: {
  project: personalProjectType[number];
  isExpanded: boolean;
  onToggle: () => void;
}) {
  const descriptionId = useId();
  return (
    <article className="group min-w-0 md:hover:bg-[#282828] transition-colors p-2 md:p-4 rounded-xl flex flex-col gap-3">
      <TrackedLink
        href={project.href}
        target="_blank"
        rel="noopener noreferrer"
        className="block rounded-lg"
        aria-label={`View project: ${project.title}`}
        analyticsEvent="project_open"
        analyticsData={{ project: project.title, source: "all_projects" }}
      >
        <div className="relative aspect-video overflow-hidden rounded-lg bg-black/20">
          <Image src={project.imageSrc} alt={project.imageAlt} fill
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
            className="object-cover" />
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 md:group-hover:opacity-100 transition-opacity bg-black/20" aria-hidden="true">
            <IoPlayCircle className="text-spotify-green text-5xl drop-shadow-lg" />
          </div>
        </div>
        <h3 className="mt-3 text-lg font-bold">{project.title}</h3>
      </TrackedLink>
      <p id={descriptionId} className={`text-sm text-spotify-grey break-words whitespace-pre-line ${isExpanded ? "" : "line-clamp-2"}`}>
        {project.description}
      </p>
      {project.description.length > 80 ? (
        <button type="button" aria-expanded={isExpanded} aria-controls={descriptionId}
          aria-label={`${isExpanded ? "Show less" : "Read more"} about ${project.title}`}
          className="flex min-h-11 items-center gap-1 text-xs font-semibold px-3 py-2 rounded-md transition-colors w-fit bg-[#232323] text-spotify-green md:hover:bg-spotify-green/10"
          onClick={onToggle}>
          <span>{isExpanded ? "Show less" : "Read more"}</span>
          <FiChevronDown aria-hidden="true" className={`transition-transform motion-reduce:transition-none text-base ml-0.5 ${isExpanded ? "rotate-180" : ""}`} />
        </button>
      ) : null}
      <div className="flex gap-1.5 flex-wrap">
        {project.tech.map((tech) => <span className="text-[10px] bg-[#2b2b2b] text-spotify-light-gray px-2 py-1 rounded-md" key={tech}>{tech}</span>)}
      </div>
    </article>
  );
}
