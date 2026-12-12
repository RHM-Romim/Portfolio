import {
  profile,
  socials,
  experience,
  education,
  featuredProject,
  moreProjects,
  publications,
  skills,
  site,
} from "@content";
import { Container } from "@/components/layout/Container";
import { Hero } from "@/components/sections/Hero";
import { Experience } from "@/components/sections/Experience";
import { FeaturedProject } from "@/components/sections/FeaturedProject";
import { MoreProjects } from "@/components/sections/MoreProjects";
import { Publications } from "@/components/sections/Publications";
import { Education } from "@/components/sections/Education";
import { Skills } from "@/components/sections/Skills";
import { ThemeToggle } from "@/components/widgets/ThemeToggle";
import { AmbientLayer } from "@/features/ambient/AmbientLayer";
import { GiftEasterEgg } from "@/features/ambient/GiftEasterEgg";

// Compose sections here. Reorder or remove a line to change the page.
export default function Home() {
  return (
    <>
      <AmbientLayer enabled={site.ambientEffects} />
      <Container>
        {!site.ambientEffects && <ThemeToggle />}
        <Hero profile={profile} socials={socials} />
        <Experience items={experience} />
        <FeaturedProject project={featuredProject} />
        <MoreProjects projects={moreProjects} />
        <Publications items={publications} />
        <Education items={education} />
        <Skills groups={skills} />
        {site.ambientEffects && <GiftEasterEgg message={site.easterEggMessage} />}
      </Container>
    </>
  );
}
