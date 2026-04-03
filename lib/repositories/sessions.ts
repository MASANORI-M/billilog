import { getDatabase, generateId, nowISO } from '@/lib/db';
import type { Session } from '@/types/models';

interface SessionRow {
  id: string;
  date: string;
  memo: string;
  created_at: string;
}

function rowToSession(row: SessionRow): Session {
  return {
    id: row.id,
    date: row.date,
    memo: row.memo,
    createdAt: row.created_at,
  };
}

export async function getAllSessions(): Promise<Session[]> {
  const db = await getDatabase();
  const rows = await db.getAllAsync<SessionRow>(
    'SELECT * FROM sessions ORDER BY date DESC'
  );
  return rows.map(rowToSession);
}

export async function getSessionById(id: string): Promise<Session | null> {
  const db = await getDatabase();
  const row = await db.getFirstAsync<SessionRow>(
    'SELECT * FROM sessions WHERE id = ?',
    [id]
  );
  return row ? rowToSession(row) : null;
}

export async function getSessionByDate(date: string): Promise<Session | null> {
  const db = await getDatabase();
  const row = await db.getFirstAsync<SessionRow>(
    'SELECT * FROM sessions WHERE date = ?',
    [date]
  );
  return row ? rowToSession(row) : null;
}

export async function createSession(date: string, memo = ''): Promise<Session> {
  const db = await getDatabase();
  const id = generateId();
  const now = nowISO();

  await db.runAsync(
    'INSERT INTO sessions (id, date, memo, created_at) VALUES (?, ?, ?, ?)',
    [id, date, memo, now]
  );

  return { id, date, memo, createdAt: now };
}

export async function updateSessionMemo(id: string, memo: string): Promise<void> {
  const db = await getDatabase();
  await db.runAsync('UPDATE sessions SET memo = ? WHERE id = ?', [memo, id]);
}

export async function deleteSession(id: string): Promise<void> {
  const db = await getDatabase();
  await db.runAsync('DELETE FROM attempts WHERE session_id = ?', [id]);
  await db.runAsync('DELETE FROM sessions WHERE id = ?', [id]);
}
