import { Link } from "react-router";
import type { ClientFeature } from "../../shared/client/feature";
import { PageHeader } from "../../shared/ui/PageHeader";

interface HomeScreenProps {
  features: readonly ClientFeature[];
}

export function HomeScreen({ features }: HomeScreenProps) {
  return (
    <>
      <PageHeader title="Home" />
      <ul className="card-list">
        {features.map((feature) => (
          <li key={feature.name}>
            <Link className="card" to={feature.path}>
              {feature.title}
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
