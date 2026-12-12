import Link from "next/link";
import { Download, Globe, Rocket } from "jiggicons-react";
import type { Profile, Social } from "@content/schema";
import { MotionSection } from "@/components/ui/MotionSection";
import { EmailCopy } from "@/components/widgets/EmailCopy";
import { LiveClock } from "@/components/widgets/LiveClock";

export function Hero({ profile, socials }: { profile: Profile; socials: Social[] }) {
  const bio = profile.tldr.replace(/^tl;dr:\s*/i, "");
  const linkedin = socials.find((s) => s.label.toLowerCase() === "linkedin");
  const github = socials.find((s) => s.label.toLowerCase() === "github");

  return (
    <MotionSection delay={0}>
      <section id="top" className="space-y-6">
        <div className="space-y-2.5">
          <LiveClock location={profile.location} timeZone={profile.timeZone} />
          <h1 className="text-[26px] leading-tight font-semibold tracking-tight text-fg sm:text-[32px]">
            {profile.name}
          </h1>
          <p className="text-[16px] font-medium text-accent">{profile.role}</p>
        </div>

        <p className="max-w-[60ch] text-[15px] leading-relaxed text-muted">{bio}</p>

        {/* Primary Action Bar */}
        <div className="flex flex-wrap items-center gap-2.5 pt-1">
          <Link
            href="/resume/"
            className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-3.5 py-1.5 text-[13px] font-medium text-bg transition-opacity hover:opacity-90"
          >
            <Download variant="duotone" size={15} animate="hover" />
            <span>View CV / Resume</span>
          </Link>

          <EmailCopy email={profile.email} />

          {github && (
            <a
              href={github.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-card px-3 py-1.5 text-[13px] font-medium text-fg transition-colors hover:border-accent/50 hover:text-accent"
            >
              <Rocket variant="duotone" size={15} animate="hover" className="text-subtle" />
              <span>GitHub</span>
            </a>
          )}

          {linkedin && (
            <a
              href={linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-card px-3 py-1.5 text-[13px] font-medium text-fg transition-colors hover:border-accent/50 hover:text-accent"
            >
              <Globe variant="duotone" size={15} animate="hover" className="text-subtle" />
              <span>LinkedIn</span>
            </a>
          )}
        </div>

        {/* Executive Credentials Strip */}
        <div className="grid grid-cols-1 gap-3 border-y border-line py-4 sm:grid-cols-3 sm:gap-4">
          <div className="space-y-0.5">
            <p className="font-mono text-[10.5px] tracking-wider text-subtle uppercase">
              Current Role
            </p>
            <p className="text-[13.5px] font-medium text-fg">Tech Product Specialist</p>
            <p className="text-[12.5px] text-subtle">Linkfy · AI Agents</p>
          </div>
          <div className="space-y-0.5">
            <p className="font-mono text-[10.5px] tracking-wider text-subtle uppercase">
              Publication
            </p>
            <p className="text-[13.5px] font-medium text-fg">Taylor &amp; Francis</p>
            <p className="text-[12.5px] text-subtle">Hybrid Q-HPC · Accepted 2026</p>
          </div>
          <div className="space-y-0.5">
            <p className="font-mono text-[10.5px] tracking-wider text-subtle uppercase">
              Education
            </p>
            <p className="text-[13.5px] font-medium text-fg">B.Sc. in CSE</p>
            <p className="text-[12.5px] text-subtle">Varendra Univ · CGPA 3.67/4.00</p>
          </div>
        </div>
      </section>
    </MotionSection>
  );
}
