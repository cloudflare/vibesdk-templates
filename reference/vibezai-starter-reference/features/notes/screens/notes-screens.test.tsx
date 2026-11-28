// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { afterEach, describe, expect, it, vi } from "vitest";
import { notesScreens } from "../client";
import type { Note } from "../types";

const NOTE: Note = { id: 7, title: "Groceries", body: "Milk and eggs", createdAt: 0, updatedAt: 86_400_000 };

interface StubbedReply {
  status: number;
  body?: unknown;
}

/** Answers each `fetch` call with the reply registered for its "METHOD path". */
function stubApi(replies: Record<string, StubbedReply>) {
  const calls: string[] = [];
  vi.stubGlobal("fetch", async (url: string, init?: RequestInit) => {
    const key = `${init?.method ?? "GET"} ${url}`;
    calls.push(key);
    const reply = replies[key] ?? { status: 404, body: { error: "Not found" } };
    const text = reply.body === undefined ? null : JSON.stringify(reply.body);
    return new Response(text, { status: reply.status });
  });
  return calls;
}

function openScreen(path: string) {
  const routes = notesScreens.screens.map(({ path: routePath, screen: Screen }) => ({
    path: routePath,
    element: <Screen />,
  }));
  render(<RouterProvider router={createMemoryRouter(routes, { initialEntries: [path] })} />);
}

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("notes screens", () => {
  it("lists notes with a link to each one", async () => {
    stubApi({ "GET /api/notes": { status: 200, body: [NOTE] } });

    openScreen("/notes");

    const link = await screen.findByRole("link", { name: /Groceries/ });
    expect(link.getAttribute("href")).toBe("/notes/7");
    expect(link.textContent).toContain("1970-01-02");
  });

  it("shows the empty state when there are no notes", async () => {
    stubApi({ "GET /api/notes": { status: 200, body: [] } });

    openScreen("/notes");

    expect(await screen.findByText("No notes yet.")).toBeTruthy();
  });

  it("shows a note's text on its detail screen", async () => {
    stubApi({ "GET /api/notes/7": { status: 200, body: NOTE } });

    openScreen("/notes/7");

    expect(await screen.findByRole("heading", { name: "Groceries" })).toBeTruthy();
    expect(screen.getByText("Milk and eggs")).toBeTruthy();
  });

  it("says so when the note does not exist", async () => {
    stubApi({});

    openScreen("/notes/99");

    expect(await screen.findByText("This note does not exist.")).toBeTruthy();
  });

  it("shows the server's field error and keeps the typed text", async () => {
    stubApi({ "POST /api/notes": { status: 422, body: { errors: { title: "Give the note a title." } } } });
    openScreen("/notes/new");

    fireEvent.change(screen.getByLabelText("Note"), { target: { value: "Milk" } });
    fireEvent.click(screen.getByRole("button", { name: "Save" }));

    expect(await screen.findByText("Give the note a title.")).toBeTruthy();
    expect((screen.getByLabelText("Note") as HTMLTextAreaElement).value).toBe("Milk");
  });

  it("saves a new note and opens it", async () => {
    const calls = stubApi({
      "POST /api/notes": { status: 201, body: NOTE },
      "GET /api/notes/7": { status: 200, body: NOTE },
    });
    openScreen("/notes/new");

    fireEvent.change(screen.getByLabelText("Title"), { target: { value: "Groceries" } });
    fireEvent.click(screen.getByRole("button", { name: "Save" }));

    expect(await screen.findByRole("heading", { name: "Groceries" })).toBeTruthy();
    expect(calls).toEqual(["POST /api/notes", "GET /api/notes/7"]);
  });

  it("deletes a note and returns to the list", async () => {
    const calls = stubApi({
      "GET /api/notes/7": { status: 200, body: NOTE },
      "DELETE /api/notes/7": { status: 204 },
      "GET /api/notes": { status: 200, body: [] },
    });
    openScreen("/notes/7");

    fireEvent.click(await screen.findByRole("button", { name: "Delete" }));

    expect(await screen.findByText("No notes yet.")).toBeTruthy();
    expect(calls).toContain("DELETE /api/notes/7");
  });
});
