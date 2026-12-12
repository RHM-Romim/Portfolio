import type { Profile, Social } from "@content/schema";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { HandNote } from "@/components/ui/HandNote";
import { EmailCopy } from "@/components/widgets/EmailCopy";
import { LiveClock } from "@/components/widgets/LiveClock";

export function Hero({ profile, socials }: { profile: Profile; socials: Social[] }) {
  return (
    <header className="space-y-5">
      <div className="space-y-1">
        <h1 className="text-xl font-semibold text-balance">Hey, I&apos;m {profile.firstName}</h1>
        <div className="flex items-baseline justify-between gap-4 text-muted">
          <p>{profile.role}</p>
          <p className="text-subtle">
            {profile.location} | <LiveClock timeZone={profile.timeZone} />
          </p>
        </div>
      </div>

      <p className="text-muted">{profile.tldr}</p>

      <div className="space-y-1">
        <HandNote className="block">My inbox is always open</HandNote>
        <EmailCopy email={profile.email} />
      </div>

      <nav aria-label="Social links" className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <HandNote>quick dm;</HandNote>
        {socials.map((s) => (
          <ExternalLink key={s.label} href={s.url} external={s.external} tooltip={s.tooltip}>
            {s.label}
          </ExternalLink>
        ))}
      </nav>
    </header>
  );
}
