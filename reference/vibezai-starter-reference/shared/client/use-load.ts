import { useEffect, useState } from "react";

export type LoadState<T> = { status: "loading" } | { status: "ready"; data: T } | { status: "failed" };

/** Loads data when the screen opens and again whenever `key` changes. */
export function useLoad<T>(load: () => Promise<T>, key: string | number): LoadState<T> {
  const [state, setState] = useState<LoadState<T>>({ status: "loading" });

  useEffect(() => {
    let current = true;
    setState({ status: "loading" });
    load().then(
      (data) => current && setState({ status: "ready", data }),
      () => current && setState({ status: "failed" }),
    );
    return () => {
      current = false;
    };
    // `load` is a new function on every render; `key` says when to load again.
  }, [key]);

  return state;
}
