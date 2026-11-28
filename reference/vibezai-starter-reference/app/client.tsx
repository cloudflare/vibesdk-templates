import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router";
import { basePath } from "../shared/client/http";
import { clientFeatures } from "./features.client";
import { buildScreenRoutes } from "./screen-routes";

const router = createBrowserRouter(buildScreenRoutes(clientFeatures), { basename: basePath || "/" });
const root = document.getElementById("root");

if (root) {
  createRoot(root).render(<RouterProvider router={router} />);
}
