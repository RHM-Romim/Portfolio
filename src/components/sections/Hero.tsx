import type { Profile, Social } from "@content/schema";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { MotionSection } from "@/components/ui/MotionSection";
import { EmailCopy } from "@/components/widgets/EmailCopy";
import { LiveClock } from "@/components/widgets/LiveClock";

export function Hero({ profile, socials }: { profile: Profile; socials: Social[] }) {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  const avatarSrc =
    profile.avatar && profile.avatar.startsWith("/") && basePath
      ? `${basePath}${profile.avatar}`
      : profile.avatar;

  return (
    <MotionSection delay={0}>
      <header className="space-y-4">
        <div className="flex items-start gap-3.5 sm:items-center">
          {avatarSrc && (
            <div className="mt-0.5 size-[48px] shrink-0 overflow-hidden rounded-xl border border-line/80 bg-surface shadow-xs sm:mt-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={avatarSrc}
                alt={profile.name}
                width={48}
                height={48}
                className="size-full object-cover object-top transition-transform duration-200 hover:scale-105"
              />
            </div>
          )}

          <div className="min-w-0 flex-1 space-y-1">
            <h1 className="text-[20px] leading-tight font-semibold tracking-tight text-balance">
              Hey, I&apos;m {profile.firstName}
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
        </div>

        <p className="text-muted">{profile.tldr}</p>

        <div className="space-y-2">
          <EmailCopy email={profile.email} />

          <nav aria-label="Social links" className="flex flex-wrap items-center gap-x-3.5 gap-y-1.5">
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
        </div>
      </header>
    </MotionSection>
  );
}
