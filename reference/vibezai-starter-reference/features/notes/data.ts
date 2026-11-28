import { z } from "zod";
import type { Database, Row } from "../../shared/db";

const TITLE_MAX = 120;
const BODY_MAX = 10_000;

export const noteInputSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "Give the note a title.")
    .max(TITLE_MAX, `Keep the title under ${TITLE_MAX} characters.`),
  body: z.string().trim().max(BODY_MAX, `Keep the note under ${BODY_MAX} characters.`),
});

export type NoteInput = z.infer<typeof noteInputSchema>;

export interface Note extends NoteInput {
  id: number;
  createdAt: number;
  updatedAt: number;
}

interface NoteRow extends Row {
  id: number;
  title: string;
  body: string;
  created_at: number;
  updated_at: number;
}

export function migrateNotes(db: Database): void {
  db.exec(`
    CREATE TABLE IF NOT EXISTS notes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      body TEXT NOT NULL,
      created_at INTEGER NOT NULL,
      updated_at INTEGER NOT NULL
    )
  `);
}

export function createNotesStore(db: Database) {
  return {
    list(): Note[] {
      return db.exec<NoteRow>("SELECT * FROM notes ORDER BY updated_at DESC, id DESC").toArray().map(toNote);
    },
    find(id: number): Note | undefined {
      return firstNote(db.exec<NoteRow>("SELECT * FROM notes WHERE id = ?", id).toArray());
    },
    insert(input: NoteInput, now: number): Note {
      const rows = db.exec<NoteRow>(
        "INSERT INTO notes (title, body, created_at, updated_at) VALUES (?, ?, ?, ?) RETURNING *",
        input.title,
        input.body,
        now,
        now,
      );
      return toNote(requireRow(rows.toArray()));
    },
    update(id: number, input: NoteInput, now: number): Note | undefined {
      const rows = db.exec<NoteRow>(
        "UPDATE notes SET title = ?, body = ?, updated_at = ? WHERE id = ? RETURNING *",
        input.title,
        input.body,
        now,
        id,
      );
      return firstNote(rows.toArray());
    },
    remove(id: number): boolean {
      return db.exec<NoteRow>("DELETE FROM notes WHERE id = ? RETURNING *", id).toArray().length > 0;
    },
  };
}

function firstNote(rows: NoteRow[]): Note | undefined {
  const row = rows[0];
  return row ? toNote(row) : undefined;
}

function requireRow(rows: NoteRow[]): NoteRow {
  const row = rows[0];
  if (!row) throw new Error("The database returned no row for an inserted note.");
  return row;
}

function toNote(row: NoteRow): Note {
  return {
    id: row.id,
    title: row.title,
    body: row.body,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}
