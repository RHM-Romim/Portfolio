import { profileSchema } from "./schema";

// Edit your personal details here.
export const profile = profileSchema.parse({
  name: "MD Robiul Hasan Murshed Romim",
  firstName: "Romim",
  role: "AI/ML Engineer & Researcher",
  // Replace public/images/avatar.jpg (cropped thumbnail) & portrait.jpg (click-to-zoom full portrait).
  avatar: "/images/avatar.jpg",
  portrait: "/images/portrait.jpg",
  location: "Rajshahi, BD",
  timeZone: "Asia/Dhaka",
  locationNote: "training models & agents in rajshahi",
  tldr: "AI/ML Engineer and Researcher building AI agents, automation workflows, and ML security systems. Currently at Linkfy, with accepted research in Hybrid Quantum–HPC (Taylor & Francis).",
  email: "mdrobiulhasanmurshedr+office@gmail.com",
});
