CREATE TABLE `session_drafts` (
	`session_id` text NOT NULL,
	`name` text NOT NULL,
	`title` text NOT NULL,
	`format` text NOT NULL,
	`audience` text NOT NULL,
	`content` text NOT NULL,
	`claims` text DEFAULT '[]' NOT NULL,
	`created_at` integer DEFAULT (cast(unixepoch('subsec') * 1000 as integer)) NOT NULL,
	`updated_at` integer DEFAULT (cast(unixepoch('subsec') * 1000 as integer)) NOT NULL,
	CONSTRAINT `session_drafts_pk` PRIMARY KEY(`session_id`, `name`),
	CONSTRAINT `fk_session_drafts_session_id_sessions_id_fk` FOREIGN KEY (`session_id`) REFERENCES `sessions`(`id`) ON DELETE CASCADE,
	CONSTRAINT "session_drafts_format_check" CHECK(format in ('html', 'markdown')),
	CONSTRAINT "session_drafts_audience_check" CHECK(audience in ('customer', 'internal'))
);
--> statement-breakpoint
CREATE TABLE `session_steps` (
	`session_id` text NOT NULL,
	`step_id` text NOT NULL,
	`label` text NOT NULL,
	`status` text NOT NULL,
	`detail` text,
	`created_at` integer DEFAULT (cast(unixepoch('subsec') * 1000 as integer)) NOT NULL,
	`updated_at` integer DEFAULT (cast(unixepoch('subsec') * 1000 as integer)) NOT NULL,
	CONSTRAINT `session_steps_pk` PRIMARY KEY(`session_id`, `step_id`),
	CONSTRAINT `fk_session_steps_session_id_sessions_id_fk` FOREIGN KEY (`session_id`) REFERENCES `sessions`(`id`) ON DELETE CASCADE,
	CONSTRAINT "session_steps_status_check" CHECK(status in ('running', 'done', 'skipped', 'failed'))
);
