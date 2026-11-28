import type { Feature } from "../shared/feature";
import { notesFeature } from "../features/notes";

/** Every feature in the app. Add a feature here to mount its routes and show it in the navigation. */
export const features: readonly Feature[] = [notesFeature];
