import { getDatabase, generateId, nowISO } from '@/lib/db';
import type { Attempt, PositionStat, ShotTypeStat, DailyStat } from '@/types/models';

interface AttemptRow {
  id: string;
  session_id: string;
  position_id: string;
  result: number;
  created_at: string;
}

function rowToAttempt(row: AttemptRow): Attempt {
  return {
    id: row.id,
    sessionId: row.session_id,
    positionId: row.position_id,
    result: row.result,
    createdAt: row.created_at,
  };
}

export async function getAttemptsBySession(sessionId: string): Promise<Attempt[]> {
  const db = await getDatabase();
  const rows = await db.getAllAsync<AttemptRow>(
    'SELECT * FROM attempts WHERE session_id = ? ORDER BY created_at ASC',
    [sessionId]
  );
  return rows.map(rowToAttempt);
}

export async function createAttempt(
  sessionId: string,
  positionId: string,
  result: number
): Promise<Attempt> {
  const db = await getDatabase();
  const id = generateId();
  const now = nowISO();

  await db.runAsync(
    'INSERT INTO attempts (id, session_id, position_id, result, created_at) VALUES (?, ?, ?, ?, ?)',
    [id, sessionId, positionId, result, now]
  );

  return { id, sessionId, positionId, result, createdAt: now };
}

export async function deleteAttempt(id: string): Promise<void> {
  const db = await getDatabase();
  await db.runAsync('DELETE FROM attempts WHERE id = ?', [id]);
}

/** 配置別の成功率統計を取得 */
export async function getPositionStats(dateFrom?: string, dateTo?: string): Promise<PositionStat[]> {
  const db = await getDatabase();
  let sql = `
    SELECT
      a.position_id,
      p.name AS position_name,
      COUNT(*) AS total,
      SUM(a.result) AS success
    FROM attempts a
    JOIN positions p ON p.id = a.position_id
    JOIN sessions s ON s.id = a.session_id
  `;
  const params: string[] = [];

  if (dateFrom) {
    sql += ' WHERE s.date >= ?';
    params.push(dateFrom);
    if (dateTo) {
      sql += ' AND s.date <= ?';
      params.push(dateTo);
    }
  } else if (dateTo) {
    sql += ' WHERE s.date <= ?';
    params.push(dateTo);
  }

  sql += ' GROUP BY a.position_id ORDER BY total DESC';

  const rows = await db.getAllAsync<{
    position_id: string;
    position_name: string;
    total: number;
    success: number;
  }>(sql, params);

  return rows.map((row) => ({
    positionId: row.position_id,
    positionName: row.position_name,
    total: row.total,
    success: row.success,
    rate: row.total > 0 ? row.success / row.total : 0,
  }));
}

/** ショット種別ごとの成功率を取得 */
export async function getShotTypeStats(dateFrom?: string, dateTo?: string): Promise<ShotTypeStat[]> {
  const db = await getDatabase();

  // positionsテーブルのshot_typesはJSON配列なので、全attemptsをJOINして集計する
  let sql = `
    SELECT
      a.position_id,
      p.shot_types,
      a.result
    FROM attempts a
    JOIN positions p ON p.id = a.position_id
    JOIN sessions s ON s.id = a.session_id
  `;
  const params: string[] = [];

  if (dateFrom) {
    sql += ' WHERE s.date >= ?';
    params.push(dateFrom);
    if (dateTo) {
      sql += ' AND s.date <= ?';
      params.push(dateTo);
    }
  } else if (dateTo) {
    sql += ' WHERE s.date <= ?';
    params.push(dateTo);
  }

  const rows = await db.getAllAsync<{
    position_id: string;
    shot_types: string;
    result: number;
  }>(sql, params);

  // ショット種別ごとに集計
  const statsMap = new Map<string, { total: number; success: number }>();
  for (const row of rows) {
    const shotTypes: string[] = JSON.parse(row.shot_types);
    for (const st of shotTypes) {
      const entry = statsMap.get(st) ?? { total: 0, success: 0 };
      entry.total += 1;
      entry.success += row.result;
      statsMap.set(st, entry);
    }
  }

  return Array.from(statsMap.entries()).map(([shotType, data]) => ({
    shotType: shotType as ShotTypeStat['shotType'],
    total: data.total,
    success: data.success,
    rate: data.total > 0 ? data.success / data.total : 0,
  }));
}

/** 日別の成功率推移を取得 */
export async function getDailyStats(dateFrom?: string, dateTo?: string): Promise<DailyStat[]> {
  const db = await getDatabase();
  let sql = `
    SELECT
      s.date,
      COUNT(*) AS total,
      SUM(a.result) AS success
    FROM attempts a
    JOIN sessions s ON s.id = a.session_id
  `;
  const params: string[] = [];

  if (dateFrom) {
    sql += ' WHERE s.date >= ?';
    params.push(dateFrom);
    if (dateTo) {
      sql += ' AND s.date <= ?';
      params.push(dateTo);
    }
  } else if (dateTo) {
    sql += ' WHERE s.date <= ?';
    params.push(dateTo);
  }

  sql += ' GROUP BY s.date ORDER BY s.date ASC';

  const rows = await db.getAllAsync<{
    date: string;
    total: number;
    success: number;
  }>(sql, params);

  return rows.map((row) => ({
    date: row.date,
    total: row.total,
    success: row.success,
    rate: row.total > 0 ? row.success / row.total : 0,
  }));
}

/** 本日の集計を取得 */
export async function getTodayStats(date: string): Promise<{ total: number; success: number; rate: number }> {
  const db = await getDatabase();
  const row = await db.getFirstAsync<{ total: number; success: number }>(
    `SELECT COUNT(*) AS total, SUM(a.result) AS success
     FROM attempts a
     JOIN sessions s ON s.id = a.session_id
     WHERE s.date = ?`,
    [date]
  );

  if (!row || row.total === 0) return { total: 0, success: 0, rate: 0 };
  return {
    total: row.total,
    success: row.success ?? 0,
    rate: row.success / row.total,
  };
}

/** 配置ごとの直近N試行を取得（苦手アラート用） */
export async function getRecentAttemptsByPosition(
  positionId: string,
  limit: number,
): Promise<Attempt[]> {
  const db = await getDatabase();
  const rows = await db.getAllAsync<AttemptRow>(
    'SELECT * FROM attempts WHERE position_id = ? ORDER BY created_at DESC LIMIT ?',
    [positionId, limit],
  );
  return rows.map(rowToAttempt).reverse(); // 古い順に戻す
}

/** 全配置の直近N日間の試行数を取得（偏りアラート用） */
export async function getAttemptCountsByPosition(
  dateFrom: string,
): Promise<{ positionId: string; count: number }[]> {
  const db = await getDatabase();
  const rows = await db.getAllAsync<{ position_id: string; count: number }>(
    `SELECT a.position_id, COUNT(*) as count
     FROM attempts a
     JOIN sessions s ON s.id = a.session_id
     WHERE s.date >= ?
     GROUP BY a.position_id`,
    [dateFrom],
  );
  return rows.map((r) => ({ positionId: r.position_id, count: r.count }));
}
