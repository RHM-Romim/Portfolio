import { momentSchema } from "./schema";
import { z } from "zod";

// Optional photo strip shown at the bottom of the "All" tab (conferences, workshops, team/photo sessions).
// Stays hidden while empty; add items anytime to enable.
export const moments = z.array(momentSchema).parse([]);
