-- Access rules name a user by id without a foreign key. Deleting the user
-- deletes the rules that name them in the same statement, so a later user
-- given the same id never inherits them.
CREATE TRIGGER `users_delete_access_rules` AFTER DELETE ON `users` BEGIN
	DELETE FROM `access_rules` WHERE `subject_kind` = 'user' AND `subject_id` = old.`id`;
END;
