import { useEffect } from "react";
import { Link, Outlet } from "react-router";
import type { ClientFeature } from "../../shared/client/feature";
import { APP_NAME } from "../app-name";

interface LayoutProps {
  features: readonly ClientFeature[];
}

/** The page shell around every screen: navigation, content area and footer. */
export function Layout({ features }: LayoutProps) {
  useEffect(() => {
    document.title = APP_NAME;
  }, []);

  return (
    <>
      <nav className="site-nav">
        <Link className="brand" to="/">
          {APP_NAME}
        </Link>
        {features.map((feature) => (
          <Link key={feature.name} to={feature.path}>
            {feature.title}
          </Link>
        ))}
      </nav>
      <main>
        <Outlet />
      </main>
      <footer className="site-footer">{APP_NAME}</footer>
    </>
  );
}
