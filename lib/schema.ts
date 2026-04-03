/** expo-sqlite 用のテーブル定義SQL */
export const CREATE_TABLES_SQL = [
  `CREATE TABLE IF NOT EXISTS positions (
    id TEXT PRIMARY KEY NOT NULL,
    name TEXT NOT NULL,
    balls TEXT NOT NULL DEFAULT '[]',
    target_pocket INTEGER,
    shot_types TEXT NOT NULL DEFAULT '[]',
    difficulty INTEGER NOT NULL DEFAULT 3,
    tags TEXT NOT NULL DEFAULT '[]',
    memo TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS sessions (
    id TEXT PRIMARY KEY NOT NULL,
    date TEXT NOT NULL,
    memo TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS attempts (
    id TEXT PRIMARY KEY NOT NULL,
    session_id TEXT NOT NULL,
    position_id TEXT NOT NULL,
    result INTEGER NOT NULL,
    created_at TEXT NOT NULL,
    FOREIGN KEY (session_id) REFERENCES sessions(id),
    FOREIGN KEY (position_id) REFERENCES positions(id)
  )`,
  `CREATE INDEX IF NOT EXISTS idx_attempts_session ON attempts(session_id)`,
  `CREATE INDEX IF NOT EXISTS idx_attempts_position ON attempts(position_id)`,
  `CREATE INDEX IF NOT EXISTS idx_sessions_date ON sessions(date)`,
];
