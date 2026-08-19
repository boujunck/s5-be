CREATE TABLE `tasks` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`title` text NOT NULL,
	`description` text,
	`status` text DEFAULT 'pending' NOT NULL,
	`priority` text,
	`due_date` text,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL
);
