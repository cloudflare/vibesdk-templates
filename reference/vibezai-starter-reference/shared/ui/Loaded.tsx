import type { ReactNode } from "react";
import type { LoadState } from "../client/use-load";

interface LoadedProps<T> {
  state: LoadState<T>;
  children: (data: T) => ReactNode;
}

/** Shows a loading or error message until the data is ready, then renders it. */
export function Loaded<T>({ state, children }: LoadedProps<T>) {
  if (state.status === "loading") return <p className="meta">Loading…</p>;
  if (state.status === "failed") return <p className="field-error">Something went wrong. Reload the page to try again.</p>;
  return <>{children(state.data)}</>;
}
