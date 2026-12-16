-- The picture on the work list. The images column stays the real screenshots.
ALTER TABLE works ADD COLUMN cover TEXT NOT NULL DEFAULT '';
