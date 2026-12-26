CREATE TABLE IF NOT EXISTS link_views (
  day TEXT NOT NULL, page TEXT NOT NULL, partner TEXT NOT NULL,
  placement TEXT NOT NULL, hits INTEGER NOT NULL,
  PRIMARY KEY(day,page,partner,placement)
) WITHOUT ROWID;
