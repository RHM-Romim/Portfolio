"use client";

import Link from "next/link";
import { Download } from "jiggicons-react";
import {
  profile,
  experience,
  education,
  featuredProject,
  moreProjects,
  publications,
  research,
  skills,
} from "@content";

export default function ResumePage() {
  const allProjects = [featuredProject, ...moreProjects];

  return (
    <div className="mx-auto max-w-2xl px-5 py-10 text-[13.5px] leading-relaxed">
      {/* Screen-only actions */}
      <div className="mb-8 flex items-center justify-between border-b border-line pb-4 print:hidden">
        <Link
          href="/"
          className="text-subtle underline decoration-line underline-offset-4 transition-colors hover:text-accent"
        >
          ← Back to portfolio
        </Link>
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-accent px-3.5 py-1.5 text-[12px] font-medium text-bg transition-opacity hover:opacity-90"
        >
          <Download variant="duotone" size={14} animate="hover" />
          <span>Print / Save as PDF</span>
        </button>
      </div>

      {/* Printable ATS-clean CV */}
      <article className="space-y-5">
        <header className="space-y-1 border-b border-line pb-4">
          <h1 className="text-2xl font-semibold tracking-tight">{profile.name}</h1>
          <p className="text-muted">{profile.role}</p>
          <p className="flex flex-wrap gap-x-2 gap-y-0.5 text-[12.5px] text-subtle">
            <span>{profile.location}</span>
            <span>·</span>
            <a href={`mailto:${profile.email}`} className="underline decoration-line underline-offset-2 hover:text-accent">
              {profile.email}
            </a>
            <span>·</span>
            <a
              href="https://linkedin.com/in/rhm-romim"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-line underline-offset-2 hover:text-accent"
            >
              linkedin.com/in/rhm-romim
            </a>
            <span>·</span>
            <a
              href="https://github.com/RHM-Romim"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-line underline-offset-2 hover:text-accent"
            >
              github.com/RHM-Romim
            </a>
          </p>
        </header>

        <section className="space-y-1">
          <h2 className="text-xs font-semibold tracking-wider text-subtle uppercase">Summary</h2>
          <p className="text-muted">{profile.tldr.replace(/^tl;dr:\s*/i, "")}</p>
        </section>

        <section className="space-y-1.5">
          <h2 className="text-xs font-semibold tracking-wider text-subtle uppercase">
            Research Interests
          </h2>
          <p className="text-muted">{research.interests.join(" · ")}</p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xs font-semibold tracking-wider text-subtle uppercase">Experience</h2>
          {experience.map((e) => (
            <div key={e.company} className="space-y-1">
              <div className="flex justify-between gap-4">
                <span className="font-medium">
                  {e.role} — {e.company}
                </span>
                <span className="text-subtle whitespace-nowrap">
                  {e.start} – {e.end}
                </span>
              </div>
              <ul className="space-y-0.5 pl-3 text-muted">
                {e.highlights.map((h) => (
                  <li key={h}>– {h}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section className="space-y-2.5">
          <h2 className="text-xs font-semibold tracking-wider text-subtle uppercase">Projects</h2>
          {allProjects.map((p) => (
            <div key={p.name} className="space-y-1">
              <div className="flex justify-between gap-4">
                <span className="font-medium">{p.name}</span>
                {p.period && <span className="text-subtle whitespace-nowrap">{p.period}</span>}
              </div>
              <p className="text-muted">{p.description}</p>
              {p.tags.length > 0 && (
                <p className="font-mono text-[11.5px] text-subtle">{p.tags.join(" · ")}</p>
              )}
            </div>
          ))}
        </section>

        <section className="space-y-2">
          <h2 className="text-xs font-semibold tracking-wider text-subtle uppercase">
            Publications
          </h2>
          {publications.map((pub) => (
            <div key={pub.title} className="space-y-0.5">
              <div className="flex justify-between gap-4">
                <span className="font-medium">{pub.title}</span>
                <span className="text-subtle whitespace-nowrap">{pub.year}</span>
              </div>
              <p className="text-muted">
                {pub.authors}. <em>{pub.venue}</em>
                {pub.status ? ` (${pub.status})` : ""}.
              </p>
            </div>
          ))}
        </section>

        <section className="space-y-1.5">
          <h2 className="text-xs font-semibold tracking-wider text-subtle uppercase">Education</h2>
          {education.map((ed) => (
            <div key={ed.institution} className="flex justify-between gap-4">
              <div>
                <span className="font-medium">{ed.degree}</span> — {ed.institution}
                {ed.detail ? ` (${ed.detail})` : ""}
              </div>
              <span className="text-subtle whitespace-nowrap">
                {ed.start} – {ed.end}
              </span>
            </div>
          ))}
        </section>

        <section className="space-y-1">
          <h2 className="text-xs font-semibold tracking-wider text-subtle uppercase">
            Technical Skills
          </h2>
          {skills.map((g) => (
            <p key={g.category} className="text-muted">
              <span className="font-medium text-fg">{g.category}:</span> {g.items.join(", ")}
            </p>
          ))}
        </section>
      </article>
    </div>
  );
}
