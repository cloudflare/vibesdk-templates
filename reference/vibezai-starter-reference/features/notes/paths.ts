const ROOT = "/notes";

/** Every URL of the notes feature, in one place. */
export const notesPaths = {
  list: ROOT,
  create: `${ROOT}/new`,
  detail: (id: number) => `${ROOT}/${id}`,
  edit: (id: number) => `${ROOT}/${id}/edit`,
  remove: (id: number) => `${ROOT}/${id}/delete`,
} as const;
