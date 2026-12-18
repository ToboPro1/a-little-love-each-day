import { kalender } from "@/content/kalender";
import type { DagInhoud } from "@/content/types";

/** Zoekt de eerste dag in de kalender met dit template, zodat tests niet van dagnummers afhangen. */
export const vind = (template: DagInhoud["template"]): DagInhoud | undefined =>
  Object.values(kalender).find((d) => d?.template === template);
