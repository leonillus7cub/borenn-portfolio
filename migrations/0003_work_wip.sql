-- 1 puts an "Under development" label on the project.
ALTER TABLE works ADD COLUMN wip INTEGER NOT NULL DEFAULT 0;
