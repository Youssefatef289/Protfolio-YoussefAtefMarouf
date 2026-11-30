"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { projects } from "@/content/projects";

const ProjectModal = dynamic(
  () => import("./ProjectModal").then((m) => m.ProjectModal),
  { ssr: false }
);

type ProjectModalContextValue = {
  openProject: (slug: string) => void;
  closeProject: () => void;
};

const ProjectModalContext = createContext<ProjectModalContextValue>({
  openProject: () => {},
  closeProject: () => {},
});

export function useProjectModal() {
  return useContext(ProjectModalContext);
}

export function ProjectModalProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const activeProject = projects.find((p) => p.slug === openSlug) ?? null;

  /* Open directly if URL has ?project=slug */
  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("project");
    if (slug && projects.some((p) => p.slug === slug)) {
      setOpenSlug(slug);
    }
  }, []);

  /* Close or switch on browser Back / Forward */
  useEffect(() => {
    const onPop = () => {
      const slug = new URLSearchParams(window.location.search).get("project");
      setOpenSlug(slug && projects.some((p) => p.slug === slug) ? slug : null);
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const openProject = useCallback((slug: string) => {
    setOpenSlug(slug);
    const url = new URL(window.location.href);
    url.searchParams.set("project", slug);
    window.history.pushState({ project: slug }, "", url);
  }, []);

  const closeProject = useCallback(() => {
    setOpenSlug(null);
    const url = new URL(window.location.href);
    url.searchParams.delete("project");
    window.history.pushState({}, "", url);
  }, []);

  return (
    <ProjectModalContext.Provider value={{ openProject, closeProject }}>
      {children}
      <ProjectModal project={activeProject} onClose={closeProject} />
    </ProjectModalContext.Provider>
  );
}
