import type { Profile, Social } from "@content/schema";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { HandNote } from "@/components/ui/HandNote";
import { MotionSection } from "@/components/ui/MotionSection";
import { EmailCopy } from "@/components/widgets/EmailCopy";
import { LiveClock } from "@/components/widgets/LiveClock";

export function Hero({ profile, socials }: { profile: Profile; socials: Social[] }) {
  return (
    <MotionSection delay={0}>
      <header className="space-y-4">
        <div className="space-y-1.5">
          {profile.availability && (
            <div className="inline-flex items-center gap-1.5 rounded-full bg-surface px-2.5 py-0.5 text-[11px] text-muted">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-70" />
                <span className="relative inline-flex size-1.5 rounded-full bg-emerald-500" />
              </span>
              <span>{profile.availability}</span>
            </div>
          )}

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

          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-muted">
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

        <nav aria-label="Social links" className="flex flex-wrap items-center gap-x-3.5 gap-y-1.5">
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
