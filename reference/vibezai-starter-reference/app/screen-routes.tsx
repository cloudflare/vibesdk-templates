import type { RouteObject } from "react-router";
import type { ClientFeature } from "../shared/client/feature";
import { HomeScreen } from "./shell/HomeScreen";
import { Layout } from "./shell/Layout";
import { NotFoundScreen } from "./shell/NotFoundScreen";

/** Every browser route: the home screen, each feature's screens and the not-found screen, inside the layout. */
export function buildScreenRoutes(features: readonly ClientFeature[]): RouteObject[] {
  const featureRoutes = features.flatMap((feature) =>
    feature.screens.map(({ path, screen: Screen }) => ({ path, element: <Screen /> })),
  );
  return [
    {
      element: <Layout features={features} />,
      children: [
        { index: true, element: <HomeScreen features={features} /> },
        ...featureRoutes,
        { path: "*", element: <NotFoundScreen /> },
      ],
    },
  ];
}
