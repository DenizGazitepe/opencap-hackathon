CREATE TABLE `access_log` (
	`id` integer PRIMARY KEY AUTOINCREMENT,
	`session_id` text NOT NULL,
	`user_id` text NOT NULL,
	`action` text NOT NULL,
	`bundle_id` text,
	`concept_id` text,
	`query` text,
	`decision` text NOT NULL,
	`rule_id` integer,
	`reason` text NOT NULL,
	`created_at` integer DEFAULT (cast(unixepoch('subsec') * 1000 as integer)) NOT NULL,
	CONSTRAINT `fk_access_log_session_id_sessions_id_fk` FOREIGN KEY (`session_id`) REFERENCES `sessions`(`id`) ON DELETE CASCADE,
	CONSTRAINT `fk_access_log_rule_id_access_rules_id_fk` FOREIGN KEY (`rule_id`) REFERENCES `access_rules`(`id`) ON DELETE SET NULL,
	CONSTRAINT "access_log_action_check" CHECK(action in ('list_bundles', 'search', 'open', 'follow_link')),
	CONSTRAINT "access_log_decision_check" CHECK(decision in ('allowed', 'denied'))
);
--> statement-breakpoint
CREATE TABLE `access_rules` (
	`id` integer PRIMARY KEY AUTOINCREMENT,
	`subject_kind` text NOT NULL,
	`subject_id` text,
	`bundle_pattern` text DEFAULT '*' NOT NULL,
	`sensitivity` text,
	`effect` text NOT NULL,
	`reason` text NOT NULL,
	`created_at` integer DEFAULT (cast(unixepoch('subsec') * 1000 as integer)) NOT NULL,
	CONSTRAINT "access_rules_subject_kind_check" CHECK(subject_kind in ('user', 'team', 'role', 'everyone')),
	CONSTRAINT "access_rules_subject_id_check" CHECK((subject_kind = 'everyone') = (subject_id is null)),
	CONSTRAINT "access_rules_sensitivity_check" CHECK(sensitivity is null or sensitivity in ('public', 'internal', 'confidential')),
	CONSTRAINT "access_rules_effect_check" CHECK(effect in ('allow', 'deny'))
);
--> statement-breakpoint
CREATE TABLE `bundles` (
	`id` text PRIMARY KEY,
	`group` text NOT NULL,
	`title` text NOT NULL,
	`description` text NOT NULL,
	`owner_team` text,
	`okf_version` text,
	`concept_count` integer DEFAULT 0 NOT NULL,
	`size_bytes` integer DEFAULT 0 NOT NULL,
	`content_hash` text,
	`source_updated_at` integer,
	`registered_at` integer DEFAULT (cast(unixepoch('subsec') * 1000 as integer)) NOT NULL,
	`updated_at` integer DEFAULT (cast(unixepoch('subsec') * 1000 as integer)) NOT NULL,
	CONSTRAINT "bundles_id_check" CHECK(id is not null),
	CONSTRAINT "bundles_group_check" CHECK(`group` in ('account', 'portfolio'))
);
--> statement-breakpoint
CREATE TABLE `concept_aliases` (
	`bundle_id` text NOT NULL,
	`alias` text NOT NULL,
	`concept_id` text NOT NULL,
	CONSTRAINT `concept_aliases_pk` PRIMARY KEY(`bundle_id`, `alias`),
	CONSTRAINT `fk_concept_aliases_bundle_id_bundles_id_fk` FOREIGN KEY (`bundle_id`) REFERENCES `bundles`(`id`) ON DELETE CASCADE,
	CONSTRAINT `fk_concept_aliases_concept_id_concepts_id_fk` FOREIGN KEY (`concept_id`) REFERENCES `concepts`(`id`) ON DELETE CASCADE
);
--> statement-breakpoint
CREATE TABLE `concept_links` (
	`from_concept_id` text NOT NULL,
	`to_path` text NOT NULL,
	`to_concept_id` text,
	`label` text,
	CONSTRAINT `concept_links_pk` PRIMARY KEY(`from_concept_id`, `to_path`),
	CONSTRAINT `fk_concept_links_from_concept_id_concepts_id_fk` FOREIGN KEY (`from_concept_id`) REFERENCES `concepts`(`id`) ON DELETE CASCADE,
	CONSTRAINT `fk_concept_links_to_concept_id_concepts_id_fk` FOREIGN KEY (`to_concept_id`) REFERENCES `concepts`(`id`) ON DELETE SET NULL
);
--> statement-breakpoint
CREATE TABLE `concepts` (
	`id` text PRIMARY KEY,
	`bundle_id` text NOT NULL,
	`path` text NOT NULL,
	`type` text,
	`title` text NOT NULL,
	`description` text,
	`sensitivity` text NOT NULL,
	`tags` text DEFAULT '[]' NOT NULL,
	`frontmatter` text DEFAULT '{}' NOT NULL,
	`body` text NOT NULL,
	`generated_at` integer,
	`stale_after` integer,
	`created_at` integer DEFAULT (cast(unixepoch('subsec') * 1000 as integer)) NOT NULL,
	CONSTRAINT `fk_concepts_bundle_id_bundles_id_fk` FOREIGN KEY (`bundle_id`) REFERENCES `bundles`(`id`) ON DELETE CASCADE,
	CONSTRAINT "concepts_id_check" CHECK(id is not null),
	CONSTRAINT "concepts_sensitivity_check" CHECK(sensitivity in ('public', 'internal', 'confidential'))
);
--> statement-breakpoint
CREATE TABLE `session_bundles` (
	`session_id` text NOT NULL,
	`bundle_id` text NOT NULL,
	`selected_at` integer DEFAULT (cast(unixepoch('subsec') * 1000 as integer)) NOT NULL,
	CONSTRAINT `session_bundles_pk` PRIMARY KEY(`session_id`, `bundle_id`),
	CONSTRAINT `fk_session_bundles_session_id_sessions_id_fk` FOREIGN KEY (`session_id`) REFERENCES `sessions`(`id`) ON DELETE CASCADE,
	CONSTRAINT `fk_session_bundles_bundle_id_bundles_id_fk` FOREIGN KEY (`bundle_id`) REFERENCES `bundles`(`id`) ON DELETE CASCADE
);
--> statement-breakpoint
CREATE TABLE `sessions` (
	`id` text PRIMARY KEY,
	`user_id` text NOT NULL,
	`created_at` integer DEFAULT (cast(unixepoch('subsec') * 1000 as integer)) NOT NULL,
	`last_active_at` integer DEFAULT (cast(unixepoch('subsec') * 1000 as integer)) NOT NULL,
	CONSTRAINT `fk_sessions_user_id_users_id_fk` FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE,
	CONSTRAINT "sessions_id_check" CHECK(id is not null)
);
--> statement-breakpoint
CREATE TABLE `teams` (
	`id` text PRIMARY KEY,
	`name` text NOT NULL,
	`description` text,
	`created_at` integer DEFAULT (cast(unixepoch('subsec') * 1000 as integer)) NOT NULL,
	CONSTRAINT "teams_id_check" CHECK(id is not null)
);
--> statement-breakpoint
CREATE TABLE `users` (
	`id` text PRIMARY KEY,
	`name` text NOT NULL,
	`role` text,
	`team_id` text,
	`created_at` integer DEFAULT (cast(unixepoch('subsec') * 1000 as integer)) NOT NULL,
	CONSTRAINT `fk_users_team_id_teams_id_fk` FOREIGN KEY (`team_id`) REFERENCES `teams`(`id`) ON DELETE SET NULL,
	CONSTRAINT "users_id_check" CHECK(id is not null)
);
--> statement-breakpoint
CREATE INDEX `access_log_session_idx` ON `access_log` (`session_id`,`created_at`);--> statement-breakpoint
CREATE INDEX `access_rules_subject_idx` ON `access_rules` (`subject_kind`,`subject_id`);--> statement-breakpoint
CREATE INDEX `bundles_group_idx` ON `bundles` (`group`);--> statement-breakpoint
CREATE INDEX `concept_links_to_idx` ON `concept_links` (`to_concept_id`);--> statement-breakpoint
CREATE UNIQUE INDEX `concepts_bundle_path_idx` ON `concepts` (`bundle_id`,`path`);--> statement-breakpoint
CREATE INDEX `concepts_bundle_sensitivity_idx` ON `concepts` (`bundle_id`,`sensitivity`);--> statement-breakpoint
CREATE INDEX `sessions_user_idx` ON `sessions` (`user_id`);--> statement-breakpoint
CREATE INDEX `users_team_idx` ON `users` (`team_id`);