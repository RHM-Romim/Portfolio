"use client";

import { useState } from "react";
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
 * Dual-track portfolio lens: lets engineering recruiters and research advisors
 * focus on the sections most relevant to them while keeping a minimal editorial layout.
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

  return (
    <div className="space-y-7 border-t border-line/60 pt-5">
      <div
        role="tablist"
        aria-label="Portfolio focus view"
        className="inline-flex items-center gap-1 rounded-full border border-line/80 bg-surface/90 p-0.5 text-[12px] backdrop-blur-xs"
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
              className={`cursor-pointer rounded-full px-2.5 py-0.5 transition-colors duration-150 ${
                active
                  ? "bg-accent font-medium text-bg"
                  : "text-subtle hover:text-fg"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {mode === "all" && (
        <div className="space-y-6">
          <Experience items={experience} />
          <FeaturedProject project={featuredProject} />
          <MoreProjects projects={moreProjects} />
          <Publications items={publications} />
          <ResearchFocus research={research} />
          <Education items={education} />
          <Skills groups={skills} />
        </div>
      )}

      {mode === "engineering" && (
        <div className="space-y-6">
          <Experience items={experience} />
          <FeaturedProject project={featuredProject} />
          <MoreProjects projects={moreProjects} />
          <Skills groups={skills} />
          <Education items={education} />
        </div>
      )}

      {mode === "research" && (
        <div className="space-y-6">
          <ResearchFocus research={research} />
          <Publications items={publications} />
          <Education items={education} />
          <FeaturedProject project={featuredProject} />
          <MoreProjects projects={moreProjects} />
        </div>
      )}
    </div>
  );
}
