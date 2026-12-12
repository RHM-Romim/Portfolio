import type { Profile, Social } from "@content/schema";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { HandNote } from "@/components/ui/HandNote";
import { MotionSection } from "@/components/ui/MotionSection";
import { EmailCopy } from "@/components/widgets/EmailCopy";
import { LiveClock } from "@/components/widgets/LiveClock";

export function Hero({ profile, socials }: { profile: Profile; socials: Social[] }) {
  return (
    <MotionSection delay={0}>
      <header className="space-y-5">
        <div className="space-y-1">
          <h1 className="text-[20px] font-semibold tracking-tight text-balance">
            <span className="relative inline-block">
              H
              <span
                aria-hidden
                className="bot-hat pointer-events-none absolute -top-2.5 -left-1 text-[11px] opacity-0 transition-all duration-300"
              >
                ✦
              </span>
            </span>
            ey, I&apos;m {profile.firstName}
          </h1>
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-muted">
            <p>{profile.role}</p>
            <LiveClock
              location={profile.location}
              timeZone={profile.timeZone}
              note={profile.locationNote}
            />
          </div>
        </div>

        <p className="text-muted">{profile.tldr}</p>

        <div className="space-y-1">
          <HandNote className="block text-[15px]">My inbox is always open</HandNote>
          <EmailCopy email={profile.email} />
        </div>

        <nav aria-label="Social links" className="flex flex-wrap items-baseline gap-x-3.5 gap-y-1.5">
          <HandNote className="text-[15px]">quick dm;</HandNote>
          {socials.map((s) => (
            <ExternalLink
              key={s.label}
              href={s.url}
              external={s.external}
              tooltip={s.tooltip}
              icon={s.icon}
            >
              {s.label}
            </ExternalLink>
          ))}
        </nav>
      </header>
    </MotionSection>
  );
}
