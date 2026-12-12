import { profileSchema } from "./schema";

// Edit your personal details here.
export const profile = profileSchema.parse({
  name: "MD Robiul Hasan Murshed Romim",
  firstName: "Romim",
  role: "AI Automation & ML Engineer",
  location: "Rajshahi, BD",
  timeZone: "Asia/Dhaka",
  locationNote: "no snow in rajshahi, so i coded it",
  tldr: "tl;dr: Computer Science graduate with a strong foundation in AI, Machine Learning, Generative AI, and workflow automation. Currently building AI agents and automation workflows at Linkfy, focused on practical, scalable, and intelligent solutions.",
  email: "mdrobiulhasanmurshedr+office@gmail.com",
});
