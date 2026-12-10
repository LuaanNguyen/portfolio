"use client";

import { useState, useEffect, useRef, useCallback, Suspense, lazy } from "react";
import Footer from "./components/Footer";
import InitialPageLoader from "./components/ui/InitialPageLoader";
import GithubContributions from "./components/sections/GithubContributions";

const ProfileCard = lazy(() => import("./components/sections/ProfileCard"));
const Projects = lazy(() => import("./components/sections/Projects"));
const FavoriteReads = lazy(() => import("./components/sections/FavoriteReads"));
const SpotifyAlbum = lazy(() => import("./components/sections/SpotifyAlbum"));
const ExperienceItem = lazy(() => import("./components/sections/ExperienceItems"));
const OpenedProjects = lazy(() => import("./components/sections/OpenedProjects"));

export default function HomeClient() {
  const [experienceSection, setExperienceSection] = useState<boolean>(false);
  const projectsTrigger = useRef<HTMLButtonElement>(null);
  const wasExpanded = useRef(false);

  const handleSetExperienceSection = useCallback(() => {
    setExperienceSection((prev) => !prev);
  }, []);

  useEffect(() => {
    if (wasExpanded.current && !experienceSection) {
      projectsTrigger.current?.focus({ preventScroll: true });
    }
    wasExpanded.current = experienceSection;
  }, [experienceSection]);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 768px)");
    const closeOnMobile = () => {
      if (!media.matches) setExperienceSection(false);
    };
    media.addEventListener("change", closeOnMobile);
    return () => media.removeEventListener("change", closeOnMobile);
  }, []);

  return (
    <>
      <InitialPageLoader />
      <main className="page-enter mx-auto mb-10 grid w-full min-w-0 max-w-[1600px] grid-cols-2 grid-rows-none gap-4 px-32 pt-6 max-lg:flex max-lg:flex-col max-md:gap-5 max-md:px-4 xl:grid-cols-6 xl:grid-rows-8">
        <Suspense fallback={
          <div className="col-span-2 xl:col-span-6 grid min-h-[800px] grid-cols-1 gap-4 md:grid-cols-3" role="status" aria-label="Loading portfolio sections">
            <div className="rounded-xl bg-spotify-light-dark" />
            <div className="rounded-xl bg-spotify-light-dark" />
            <div className="rounded-xl bg-spotify-light-dark" />
          </div>
        }>
        <ProfileCard />
        {experienceSection ? (
          <OpenedProjects
            onSetExperienceSection={handleSetExperienceSection}
            className="max-md:hidden"
          />
        ) : (
          <>
            <ExperienceItem />
            <Projects
              onSetExperienceSection={handleSetExperienceSection}
              triggerRef={projectsTrigger}
            />
            <OpenedProjects className="block md:hidden" />
            <FavoriteReads />
          </>
        )}
        <GithubContributions />

        <SpotifyAlbum />

        <Footer />
        </Suspense>
      </main>
    </>
  );
}
