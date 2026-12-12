import { profileSchema } from "./schema";

// ✏️ Edit your personal details here.
export const profile = profileSchema.parse({
  name: "Your Name",
  firstName: "Your",
  role: "Software Engineer & Designer",
  location: "Dhaka, BD",
  timeZone: "Asia/Dhaka",
  tldr: "tl;dr: Write one or two sentences about your experience and what you build.",
  email: "you@example.com",
});
