import {
  profile,
  socials,
  experience,
  education,
  featuredProject,
  moreProjects,
  publications,
  research,
  skills,
  site,
} from "@content";
import { Container } from "@/components/layout/Container";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { PortfolioView } from "@/components/PortfolioView";
import { AmbientLayer } from "@/features/ambient/AmbientLayer";

// Compose the portfolio here. Content comes from `content/`.
export default function Home() {
  return (
    <>
      <AmbientLayer enabled={site.ambientEffects} />
      <Navbar />
      <Container>
        <Hero profile={profile} socials={socials} />
        <PortfolioView
          experience={experience}
          featuredProject={featuredProject}
          moreProjects={moreProjects}
          publications={publications}
          research={research}
          education={education}
          skills={skills}
        />
        <Footer name={profile.name} location={profile.location} />
      </Container>
    </>
  );
}
