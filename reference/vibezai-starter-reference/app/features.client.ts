import type { ClientFeature } from "../shared/client/feature";
import { notesScreens } from "../features/notes/client";

/** The browser half of every feature. Add a feature here to show its screens and its navigation link. */
export const clientFeatures: readonly ClientFeature[] = [notesScreens];
