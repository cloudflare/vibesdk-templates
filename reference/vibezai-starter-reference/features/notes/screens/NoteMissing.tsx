import { ButtonLink } from "../../../shared/ui/Button";
import { EmptyState } from "../../../shared/ui/EmptyState";
import { notesPaths } from "../paths";

export function NoteMissing() {
  return <EmptyState message="This note does not exist." action={<ButtonLink to={notesPaths.list}>All notes</ButtonLink>} />;
}
