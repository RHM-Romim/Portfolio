import type { Profile, Social } from "@content/schema";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { MotionSection } from "@/components/ui/MotionSection";
import { AvatarLightbox } from "@/components/widgets/AvatarLightbox";
import { EmailCopy } from "@/components/widgets/EmailCopy";
import { LiveClock } from "@/components/widgets/LiveClock";

export function Hero({ profile, socials }: { profile: Profile; socials: Social[] }) {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  const resolveAsset = (path?: string) =>
    path && path.startsWith("/") && basePath ? `${basePath}${path}` : path;
  const avatarSrc = resolveAsset(profile.avatar);
  const portraitSrc = resolveAsset(profile.portrait);

  return (
    <MotionSection delay={0}>
      <header className="space-y-4">
        <div className="flex items-start gap-3.5 sm:items-center">
          {avatarSrc && (
            <AvatarLightbox
              src={avatarSrc}
              fullSrc={portraitSrc}
              name={profile.name}
              role={profile.role}
              location={profile.location}
            />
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
