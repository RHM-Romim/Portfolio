import { educationSchema } from "./schema";
import { z } from "zod";

export const education = z.array(educationSchema).parse([
  {
    institution: "Varendra University",
    degree: "B.Sc. in Computer Science & Engineering",
    detail: "CGPA 3.67/4.00",
    start: "07/22",
    end: "08/26",
    badge: { letter: "V", color: "violet", logo: "/logos/varendra.png" },
  },
]);
