"use client";

import { useState } from "react";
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
  { id: "all", label: "Overview" },
  { id: "engineering", label: "AI / ML Engineering" },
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
 * Dual-track portfolio lens: lets hiring managers and research advisors
 * focus on the sections most relevant to them.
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
    <div className="space-y-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Portfolio focus view"
          className="inline-flex items-center gap-1 rounded-lg border border-line bg-card p-1 text-[12.5px]"
        >
          {tabs.map((tab) => {
            const active = mode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setMode(tab.id)}
                className={`cursor-pointer rounded-md px-3 py-1 font-medium transition-colors duration-150 ${
                  active ? "bg-accent text-bg" : "text-subtle hover:text-fg"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {mode === "all" && (
        <div className="space-y-10">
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
        <div className="space-y-10">
          <Experience items={experience} />
          <FeaturedProject project={featuredProject} />
          <MoreProjects projects={moreProjects} />
          <Skills groups={skills} />
          <Education items={education} />
        </div>
      )}

      {mode === "research" && (
        <div className="space-y-10">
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
