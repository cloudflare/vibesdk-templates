const ROOT = "/notes";

/** Every browser path of the notes feature, in one place. */
export const notesPaths = {
  list: ROOT,
  create: `${ROOT}/new`,
  detail: (id: number | string) => `${ROOT}/${id}`,
  edit: (id: number | string) => `${ROOT}/${id}/edit`,
} as const;
