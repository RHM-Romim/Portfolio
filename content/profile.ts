import { profileSchema } from "./schema";

// Edit your personal details here.
export const profile = profileSchema.parse({
  name: "MD Robiul Hasan Murshed Romim",
  firstName: "Romim",
  role: "AI/ML Engineer & Researcher",
  availability: "Open to AI/ML Engineering & Research roles",
  location: "Rajshahi, BD",
  timeZone: "Asia/Dhaka",
  locationNote: "training models & agents in rajshahi",
  tldr: "tl;dr: Computer Science graduate bridging applied AI/ML engineering and systems research. Currently building AI agents and automation workflows at Linkfy, with published work on Hybrid Quantum–HPC architectures and ML-driven network security.",
  email: "mdrobiulhasanmurshedr+office@gmail.com",
});
