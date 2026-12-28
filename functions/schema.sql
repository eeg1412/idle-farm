-- Cloud save tables for D1 (docs/cloudflare.md#云存档).
-- data stays the last column so reading metadata does not walk its overflow pages.

CREATE TABLE IF NOT EXISTS saves (
  id TEXT PRIMARY KEY,
  env TEXT NOT NULL,
  version INTEGER NOT NULL,
  ops INTEGER NOT NULL,
  device TEXT NOT NULL,
  upload_id TEXT NOT NULL,
  save_build INTEGER NOT NULL,
  summary TEXT NOT NULL,
  updated_at INTEGER NOT NULL,
  history_at INTEGER NOT NULL,
  data BLOB NOT NULL
);

CREATE TABLE IF NOT EXISTS history (
  id TEXT PRIMARY KEY,
  save_id TEXT NOT NULL,
  kind TEXT NOT NULL,
  summary TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  data BLOB NOT NULL
);

CREATE INDEX IF NOT EXISTS history_save_id ON history (save_id);

CREATE TABLE IF NOT EXISTS create_limits (
  key TEXT PRIMARY KEY,
  day TEXT NOT NULL,
  created INTEGER NOT NULL
);
