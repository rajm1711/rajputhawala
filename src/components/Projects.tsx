"use client";
import { useMemo, useState } from "react";
import { projects } from "@/data/resumeData";
import { ProjectCard } from "./PortfolioUI";
const displayOrder = [
  "swan-ecom",
  "forma-studio",
  "edge-iq",
  "assemble-teams",
  "rhodeskin-clone",
  "inbuildify",
  "foreclosed",
  "sovereignlending",
  "ecombackend",
];
const orderedProjects = [...projects].sort(
  (a, b) => displayOrder.indexOf(a.id) - displayOrder.indexOf(b.id),
);
const filters = [
  "All work",
  "Independent",
  "Professional",
  "In progress",
] as const;
export default function Projects() {
  const [filter, setFilter] = useState<string>("All work");
  const [search, setSearch] = useState("");
  const shown = useMemo(
    () =>
      orderedProjects.filter((project) => {
        const match =
          filter === "All work" ||
          (filter === "Professional"
            ? project.type === "office"
            : filter === "In progress"
              ? project.type === "personal"
              : project.type !== "office" && project.type !== "personal");
        return (
          match &&
          [project.title, project.description, ...project.technologies]
            .join(" ")
            .toLowerCase()
            .includes(search.toLowerCase().trim())
        );
      }),
    [filter, search],
  );
  return (
    <>
      <div className="filter-bar" role="group" aria-label="Filter projects">
        {filters.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={filter === item}
            onClick={() => setFilter(item)}
          >
            {item}
          </button>
        ))}
        <label className="sr-only" htmlFor="project-search">
          Search projects or technologies
        </label>
        <input
          id="project-search"
          type="search"
          placeholder="Search work or technology"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      <p className="sr-only" role="status">
        {shown.length} projects found
      </p>
      {shown.length ? (
        <div className="project-grid">
          {shown.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <h2>No projects match just yet.</h2>
          <p>Try another technology or clear your filters.</p>
          <button
            className="button button-secondary"
            onClick={() => {
              setFilter("All work");
              setSearch("");
            }}
          >
            Clear filters
          </button>
        </div>
      )}
    </>
  );
}
