/* Product management extensions: scheduling, recurring tasks, and personal life. */

ALTER TABLE public.tasks
  ADD COLUMN IF NOT EXISTS recurrence_rule text,
  ADD COLUMN IF NOT EXISTS estimated_minutes integer NOT NULL DEFAULT 30
    CHECK (estimated_minutes BETWEEN 5 AND 1440);

ALTER TABLE public.projects
  ADD COLUMN IF NOT EXISTS category text NOT NULL DEFAULT 'General';

ALTER TABLE public.notes
  ADD COLUMN IF NOT EXISTS category text NOT NULL DEFAULT 'General',
  ADD COLUMN IF NOT EXISTS project_id uuid REFERENCES public.projects(id) ON DELETE SET NULL;

CREATE INDEX IF NOT EXISTS idx_notes_project ON public.notes(project_id);

CREATE TABLE IF NOT EXISTS public.time_blocks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  task_id uuid REFERENCES public.tasks(id) ON DELETE SET NULL,
  event_id uuid REFERENCES public.events(id) ON DELETE SET NULL,
  title text NOT NULL,
  block_date date NOT NULL,
  start_time time NOT NULL,
  end_time time NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CHECK (end_time > start_time)
);

CREATE INDEX IF NOT EXISTS idx_time_blocks_user_date
  ON public.time_blocks(user_id, block_date, start_time);

CREATE TABLE IF NOT EXISTS public.routines (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  name text NOT NULL,
  description text,
  frequency text NOT NULL DEFAULT 'daily',
  time_of_day time,
  archived boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.responsibilities (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  title text NOT NULL,
  description text,
  due_date date,
  completed boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.reminders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  title text NOT NULL,
  remind_at timestamptz NOT NULL,
  completed boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_routines_user ON public.routines(user_id) WHERE archived = false;
CREATE INDEX IF NOT EXISTS idx_responsibilities_user_due ON public.responsibilities(user_id, due_date);
CREATE INDEX IF NOT EXISTS idx_reminders_user_time ON public.reminders(user_id, remind_at);

DO $$
DECLARE
  table_name text;
BEGIN
  FOREACH table_name IN ARRAY ARRAY['time_blocks', 'routines', 'responsibilities', 'reminders'] LOOP
    EXECUTE format('DROP TRIGGER IF EXISTS set_updated_at ON public.%I', table_name);
    EXECUTE format(
      'CREATE TRIGGER set_updated_at BEFORE UPDATE ON public.%I FOR EACH ROW EXECUTE FUNCTION public.set_updated_at()',
      table_name
    );
  END LOOP;
END $$;

-- Cross-record references remain owner-scoped as well as row-scoped.
DROP POLICY IF EXISTS "insert_own_time_blocks" ON public.time_blocks;
CREATE POLICY "insert_own_time_blocks" ON public.time_blocks FOR INSERT TO authenticated
WITH CHECK (
  auth.uid() = user_id
  AND (task_id IS NULL OR EXISTS (SELECT 1 FROM public.tasks WHERE tasks.id = time_blocks.task_id AND tasks.user_id = auth.uid()))
  AND (event_id IS NULL OR EXISTS (SELECT 1 FROM public.events WHERE events.id = time_blocks.event_id AND events.user_id = auth.uid()))
);

DROP POLICY IF EXISTS "update_own_time_blocks" ON public.time_blocks;
CREATE POLICY "update_own_time_blocks" ON public.time_blocks FOR UPDATE TO authenticated
USING (auth.uid() = user_id)
WITH CHECK (
  auth.uid() = user_id
  AND (task_id IS NULL OR EXISTS (SELECT 1 FROM public.tasks WHERE tasks.id = time_blocks.task_id AND tasks.user_id = auth.uid()))
  AND (event_id IS NULL OR EXISTS (SELECT 1 FROM public.events WHERE events.id = time_blocks.event_id AND events.user_id = auth.uid()))
);

DROP POLICY IF EXISTS "insert_own_habit_logs" ON public.habit_logs;
CREATE POLICY "insert_own_habit_logs" ON public.habit_logs FOR INSERT TO authenticated
WITH CHECK (
  auth.uid() = user_id
  AND EXISTS (SELECT 1 FROM public.habits WHERE habits.id = habit_logs.habit_id AND habits.user_id = auth.uid())
);

ALTER TABLE public.time_blocks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.routines ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.responsibilities ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reminders ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON public.time_blocks TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.routines TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.responsibilities TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.reminders TO authenticated;

DO $$
DECLARE
  table_name text;
BEGIN
  FOREACH table_name IN ARRAY ARRAY['time_blocks', 'routines', 'responsibilities', 'reminders'] LOOP
    EXECUTE format('DROP POLICY IF EXISTS "select_own_%s" ON public.%I', table_name, table_name);
    EXECUTE format('CREATE POLICY "select_own_%s" ON public.%I FOR SELECT TO authenticated USING (auth.uid() = user_id)', table_name, table_name);
    EXECUTE format('DROP POLICY IF EXISTS "insert_own_%s" ON public.%I', table_name, table_name);
    EXECUTE format('CREATE POLICY "insert_own_%s" ON public.%I FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id)', table_name, table_name);
    EXECUTE format('DROP POLICY IF EXISTS "update_own_%s" ON public.%I', table_name, table_name);
    EXECUTE format('CREATE POLICY "update_own_%s" ON public.%I FOR UPDATE TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id)', table_name, table_name);
    EXECUTE format('DROP POLICY IF EXISTS "delete_own_%s" ON public.%I', table_name, table_name);
    EXECUTE format('CREATE POLICY "delete_own_%s" ON public.%I FOR DELETE TO authenticated USING (auth.uid() = user_id)', table_name, table_name);
  END LOOP;
END $$;

