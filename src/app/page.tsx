import { profile, socials, experience, featuredProject, moreProjects } from "@content";
import { Container } from "@/components/layout/Container";
import { Hero } from "@/components/sections/Hero";
import { Experience } from "@/components/sections/Experience";
import { FeaturedProject } from "@/components/sections/FeaturedProject";
import { MoreProjects } from "@/components/sections/MoreProjects";
import { ThemeToggle } from "@/components/widgets/ThemeToggle";

// Compose sections here. Reorder or remove a line to change the page.
export default function Home() {
  return (
    <Container>
      <ThemeToggle />
      <Hero profile={profile} socials={socials} />
      <Experience items={experience} />
      <FeaturedProject project={featuredProject} />
      <MoreProjects projects={moreProjects} />
    </Container>
  );
}
