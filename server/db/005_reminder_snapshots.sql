-- The owner's reminders as the iPhone last saw them, for the weekly review:
-- the open ones and those completed in the last 30 days (title, list, dates;
-- never notes). One row per account, replaced on each report. Apple Reminders
-- stays the only store of tasks; this is a read-only copy for the review, and
-- nothing here is ever written back to Reminders.
CREATE TABLE IF NOT EXISTS rai_reminder_snapshots (
  user_id uuid PRIMARY KEY REFERENCES rai_users(id) ON DELETE CASCADE,
  reported_at timestamptz NOT NULL DEFAULT now(),
  payload jsonb NOT NULL
);

DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'reminders_ai_runtime') THEN
    GRANT SELECT, INSERT, UPDATE, DELETE ON rai_reminder_snapshots TO reminders_ai_runtime;
  END IF;
END $$;
