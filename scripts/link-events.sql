CREATE TABLE IF NOT EXISTS link_events (
  day TEXT NOT NULL, page TEXT NOT NULL, partner TEXT NOT NULL,
  placement TEXT NOT NULL, category TEXT NOT NULL, section TEXT NOT NULL,
  hits INTEGER NOT NULL,
  PRIMARY KEY(day,page,partner,placement,category,section)
) WITHOUT ROWID;
