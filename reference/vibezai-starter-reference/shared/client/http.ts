/** Where the app is served from. "/" on the live address, a longer prefix inside a preview. */
export const basePath = new URL(document.baseURI).pathname.replace(/\/$/, "");

export interface ApiResponse {
  status: number;
  /** The parsed JSON body, or undefined when the server sent none. */
  data: unknown;
}

/** Calls one of the app's own JSON routes, for example callApi("GET", "/api/notes"). */
export async function callApi(method: string, path: string, body?: unknown): Promise<ApiResponse> {
  const response = await fetch(basePath + path, {
    method,
    headers: body === undefined ? undefined : { "content-type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  if (response.status >= 500) {
    throw new Error(`${method} ${path} failed with status ${response.status}.`);
  }
  const text = await response.text();
  return { status: response.status, data: text ? (JSON.parse(text) as unknown) : undefined };
}
