"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { site } from "@content/site";
import { playSoftTick } from "@/lib/sound";
import type {
  Education as EducationItem,
  Experience as ExperienceItem,
  Project,
  Publication,
  Research,
  SkillGroup,
} from "@content/schema";
import { Experience } from "@/components/sections/Experience";
import { FeaturedProject } from "@/components/sections/FeaturedProject";
import { MoreProjects } from "@/components/sections/MoreProjects";
import { Publications } from "@/components/sections/Publications";
import { ResearchFocus } from "@/components/sections/ResearchFocus";
import { Education } from "@/components/sections/Education";
import { Skills } from "@/components/sections/Skills";

type ViewMode = "all" | "engineering" | "research";

const tabs: { id: ViewMode; label: string }[] = [
  { id: "all", label: "All" },
  { id: "engineering", label: "AI / ML Eng" },
  { id: "research", label: "Research" },
];

type Props = {
  experience: ExperienceItem[];
  featuredProject: Project;
  moreProjects: Project[];
  publications: Publication[];
  research: Research;
  education: EducationItem[];
  skills: SkillGroup[];
};

/**
 * Dual-track portfolio lens with smooth GPU sliding tab indicator and crisp crossfade.
 */
export function PortfolioView({
  experience,
  featuredProject,
  moreProjects,
  publications,
  research,
  education,
  skills,
}: Props) {
  const [mode, setMode] = useState<ViewMode>("all");
  const reduced = useReducedMotion();

  return (
    <div className="space-y-7 border-t border-line/60 pt-5">
      <div
        role="tablist"
        aria-label="Portfolio focus view"
        className="inline-flex items-center gap-0.5 rounded-full border border-line/80 bg-surface/90 p-0.5 text-[12px]"
      >
        {tabs.map((tab) => {
          const active = mode === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                if (site.soundEffects && mode !== tab.id) playSoftTick();
                setMode(tab.id);
              }}
              className={`relative cursor-pointer rounded-full px-2.5 py-0.5 transition-colors duration-150 ${
                active ? "font-medium text-bg" : "text-subtle hover:text-fg"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="active-track-pill"
                  transition={
                    reduced
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 480, damping: 34 }
                  }
                  className="absolute inset-0 -z-10 rounded-full bg-accent"
                />
              )}
              <span className="relative z-10">{tab.label}</span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={mode}
          initial={reduced ? false : { opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduced ? undefined : { opacity: 0, y: -3 }}
          transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-6"
        >
          {mode === "all" && (
            <>
              <Experience items={experience} />
              <FeaturedProject project={featuredProject} />
              <MoreProjects projects={moreProjects} />
              <Publications items={publications} />
              <ResearchFocus research={research} />
              <Education items={education} />
              <Skills groups={skills} />
            </>
          )}

          {mode === "engineering" && (
            <>
              <Experience items={experience} />
              <FeaturedProject project={featuredProject} />
              <MoreProjects projects={moreProjects} />
              <Skills groups={skills} />
              <Education items={education} />
            </>
          )}

          {mode === "research" && (
            <>
              <ResearchFocus research={research} />
              <Publications items={publications} />
              <Education items={education} />
              <FeaturedProject project={featuredProject} />
              <MoreProjects projects={moreProjects} />
            </>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
