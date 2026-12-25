CREATE TABLE IF NOT EXISTS sg_presets (
  id TEXT PRIMARY KEY,
  owner_user_id TEXT NOT NULL,
  label TEXT NOT NULL,
  members INTEGER NOT NULL,
  workspaces INTEGER NOT NULL,
  storage_gb INTEGER NOT NULL,
  cycle TEXT NOT NULL,
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_sg_presets_owner_time ON sg_presets(owner_user_id, created_at DESC);
