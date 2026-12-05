PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_access_rules` (
	`id` integer PRIMARY KEY AUTOINCREMENT,
	`subject_kind` text NOT NULL,
	`subject_id` text,
	`bundle_pattern` text DEFAULT '*' NOT NULL,
	`sensitivity` text,
	`effect` text NOT NULL,
	`permission` text DEFAULT 'read' NOT NULL,
	`reason` text NOT NULL,
	`created_at` integer DEFAULT (cast(unixepoch('subsec') * 1000 as integer)) NOT NULL,
	CONSTRAINT "access_rules_subject_kind_check" CHECK(subject_kind in ('user', 'team', 'role', 'everyone')),
	CONSTRAINT "access_rules_subject_id_check" CHECK((subject_kind = 'everyone') = (subject_id is null)),
	CONSTRAINT "access_rules_sensitivity_check" CHECK(sensitivity is null or sensitivity in ('public', 'internal', 'confidential')),
	CONSTRAINT "access_rules_effect_check" CHECK(effect in ('allow', 'deny')),
	CONSTRAINT "access_rules_permission_check" CHECK(permission in ('read', 'write'))
);
--> statement-breakpoint
INSERT INTO `__new_access_rules`(`id`, `subject_kind`, `subject_id`, `bundle_pattern`, `sensitivity`, `effect`, `reason`, `created_at`) SELECT `id`, `subject_kind`, `subject_id`, `bundle_pattern`, `sensitivity`, `effect`, `reason`, `created_at` FROM `access_rules`;--> statement-breakpoint
DROP TABLE `access_rules`;--> statement-breakpoint
ALTER TABLE `__new_access_rules` RENAME TO `access_rules`;--> statement-breakpoint
PRAGMA foreign_keys=ON;--> statement-breakpoint
PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_access_log` (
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
	CONSTRAINT `fk_access_log_rule_id_access_rules_id_fk` FOREIGN KEY (`rule_id`) REFERENCES `access_rules`(`id`) ON DELETE SET NULL,
	CONSTRAINT "access_log_action_check" CHECK(action in ('list_bundles', 'select_bundles', 'list_files', 'search', 'open', 'follow_link', 'write', 'delete')),
	CONSTRAINT "access_log_decision_check" CHECK(decision in ('allowed', 'denied'))
);
--> statement-breakpoint
INSERT INTO `__new_access_log`(`id`, `session_id`, `user_id`, `action`, `bundle_id`, `concept_id`, `query`, `decision`, `rule_id`, `reason`, `created_at`) SELECT `id`, `session_id`, `user_id`, `action`, `bundle_id`, `concept_id`, `query`, `decision`, `rule_id`, `reason`, `created_at` FROM `access_log`;--> statement-breakpoint
DROP TABLE `access_log`;--> statement-breakpoint
ALTER TABLE `__new_access_log` RENAME TO `access_log`;--> statement-breakpoint
PRAGMA foreign_keys=ON;--> statement-breakpoint
CREATE INDEX `access_rules_subject_idx` ON `access_rules` (`subject_kind`,`subject_id`);--> statement-breakpoint
CREATE INDEX `access_log_session_idx` ON `access_log` (`session_id`,`created_at`);