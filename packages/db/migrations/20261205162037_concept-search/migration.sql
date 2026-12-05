-- Full-text search over concepts. The FTS5 table keeps its own copy of the
-- searchable text, keyed by the unindexed concept id, and triggers keep it in
-- step with `concepts`. Queries join it back to `concepts` and filter by the
-- caller's eligible bundles and sensitivities before anything is returned.
CREATE VIRTUAL TABLE `concepts_fts` USING fts5(
	`concept_id` UNINDEXED,
	`title`,
	`description`,
	`tags`,
	`body`,
	tokenize = 'porter unicode61 remove_diacritics 2'
);
--> statement-breakpoint
CREATE TRIGGER `concepts_fts_insert` AFTER INSERT ON `concepts` BEGIN
	INSERT INTO `concepts_fts` (`concept_id`, `title`, `description`, `tags`, `body`)
	VALUES (new.`id`, new.`title`, coalesce(new.`description`, ''), new.`tags`, new.`body`);
END;
--> statement-breakpoint
CREATE TRIGGER `concepts_fts_delete` AFTER DELETE ON `concepts` BEGIN
	DELETE FROM `concepts_fts` WHERE `concept_id` = old.`id`;
END;
--> statement-breakpoint
CREATE TRIGGER `concepts_fts_update` AFTER UPDATE ON `concepts` BEGIN
	DELETE FROM `concepts_fts` WHERE `concept_id` = old.`id`;
	INSERT INTO `concepts_fts` (`concept_id`, `title`, `description`, `tags`, `body`)
	VALUES (new.`id`, new.`title`, coalesce(new.`description`, ''), new.`tags`, new.`body`);
END;
