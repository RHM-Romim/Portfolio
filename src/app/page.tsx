import {
  profile,
  socials,
  experience,
  education,
  courses,
  moments,
  featuredProject,
  moreProjects,
  publications,
  research,
  skills,
  site,
} from "@content";
import { Container } from "@/components/layout/Container";
import { Hero } from "@/components/sections/Hero";
import { PortfolioView } from "@/components/PortfolioView";
import { ThemeToggle } from "@/components/widgets/ThemeToggle";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { AmbientLayer } from "@/features/ambient/AmbientLayer";
import { GiftEasterEgg } from "@/features/ambient/GiftEasterEgg";

// Compose the portfolio here. Content comes from `content/`.
export default function Home() {
  return (
    <>
      <ScrollProgress />
      <AmbientLayer enabled={site.ambientEffects} />
      <Container>
        {!site.ambientEffects && <ThemeToggle />}
        <Hero profile={profile} socials={socials} />
        <PortfolioView
          experience={experience}
          featuredProject={featuredProject}
          moreProjects={moreProjects}
          publications={publications}
          research={research}
          courses={courses}
          education={education}
          skills={skills}
          moments={moments}
        />
        {site.ambientEffects && <GiftEasterEgg />}
      </Container>
    </>
  );
}
