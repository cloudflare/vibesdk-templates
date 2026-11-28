import type { ComponentType } from "react";

export interface ScreenRoute {
  /** Browser path, for example "/notes/:id". */
  path: string;
  screen: ComponentType;
}

/** The browser half of a feature, exported from its public client.ts. */
export interface ClientFeature {
  /** Folder name under features/. */
  name: string;
  /** Label shown in the navigation. */
  title: string;
  /** Where the navigation link goes. */
  path: string;
  screens: readonly ScreenRoute[];
}
