import type { SQLiteBindValue } from 'expo-sqlite';
import { getDatabase, generateId, nowISO } from '@/lib/db';
import type { Position } from '@/types/models';

interface PositionRow {
  id: string;
  name: string;
  balls: string;
  target_pocket: number | null;
  shot_types: string;
  difficulty: number;
  tags: string;
  memo: string;
  created_at: string;
  updated_at: string;
}

function rowToPosition(row: PositionRow): Position {
  return {
    id: row.id,
    name: row.name,
    balls: JSON.parse(row.balls),
    targetPocket: row.target_pocket,
    shotTypes: JSON.parse(row.shot_types),
    difficulty: row.difficulty,
    tags: JSON.parse(row.tags),
    memo: row.memo,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export async function getAllPositions(): Promise<Position[]> {
  const db = await getDatabase();
  const rows = await db.getAllAsync<PositionRow>(
    'SELECT * FROM positions ORDER BY updated_at DESC'
  );
  return rows.map(rowToPosition);
}

export async function getPositionById(id: string): Promise<Position | null> {
  const db = await getDatabase();
  const row = await db.getFirstAsync<PositionRow>(
    'SELECT * FROM positions WHERE id = ?',
    [id]
  );
  return row ? rowToPosition(row) : null;
}

export async function createPosition(
  data: Omit<Position, 'id' | 'createdAt' | 'updatedAt'>
): Promise<Position> {
  const db = await getDatabase();
  const id = generateId();
  const now = nowISO();

  await db.runAsync(
    `INSERT INTO positions (id, name, balls, target_pocket, shot_types, difficulty, tags, memo, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      id,
      data.name,
      JSON.stringify(data.balls),
      data.targetPocket,
      JSON.stringify(data.shotTypes),
      data.difficulty,
      JSON.stringify(data.tags),
      data.memo,
      now,
      now,
    ]
  );

  return {
    id,
    ...data,
    createdAt: now,
    updatedAt: now,
  };
}

export async function updatePosition(
  id: string,
  data: Partial<Omit<Position, 'id' | 'createdAt' | 'updatedAt'>>
): Promise<void> {
  const db = await getDatabase();
  const now = nowISO();

  const sets: string[] = ['updated_at = ?'];
  const values: SQLiteBindValue[] = [now];

  if (data.name !== undefined) { sets.push('name = ?'); values.push(data.name); }
  if (data.balls !== undefined) { sets.push('balls = ?'); values.push(JSON.stringify(data.balls)); }
  if (data.targetPocket !== undefined) { sets.push('target_pocket = ?'); values.push(data.targetPocket); }
  if (data.shotTypes !== undefined) { sets.push('shot_types = ?'); values.push(JSON.stringify(data.shotTypes)); }
  if (data.difficulty !== undefined) { sets.push('difficulty = ?'); values.push(data.difficulty); }
  if (data.tags !== undefined) { sets.push('tags = ?'); values.push(JSON.stringify(data.tags)); }
  if (data.memo !== undefined) { sets.push('memo = ?'); values.push(data.memo); }

  values.push(id);
  await db.runAsync(
    `UPDATE positions SET ${sets.join(', ')} WHERE id = ?`,
    values
  );
}

export async function deletePosition(id: string): Promise<void> {
  const db = await getDatabase();
  await db.runAsync('DELETE FROM positions WHERE id = ?', [id]);
}
