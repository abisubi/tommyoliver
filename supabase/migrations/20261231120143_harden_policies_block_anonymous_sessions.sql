/*
# Block anonymous sign-in sessions from all RLS policies

1. Background
- Supabase projects can allow "anonymous sign-ins": a visitor gets a session
  whose JWT carries the `authenticated` Postgres role plus an `is_anonymous`
  claim set to true. Any policy written as `TO authenticated using
  (auth.uid() = user_id)` cannot distinguish those visitors from real,
  verified accounts — the linter reports this as "Anonymous Access Policies".

2. What this does
- Re-creates every policy on every public table with an added check that the
  caller's session is a real one: `(select (auth.jwt()->>'is_anonymous')::boolean) is false`
  AND the existing ownership predicate (`auth.uid() = user_id`, or the
  parent-task EXISTS check for `task_categories`, or `auth.uid() = id` for
  profiles).
- Anonymous sessions now match zero rows and fail every write on every table.
- Real email/password users are unaffected.

3. Tables and policies recreated (same names, same commands, hardened bodies)
- profiles, projects, categories, tasks, task_categories, subtasks,
  events, habits, habit_logs, goals, notes, activity_logs, ai_chats,
  ai_conversations — SELECT / INSERT / UPDATE / DELETE as before.

4. Security changes
- No grants change. RLS stays enabled. Policy role targets stay `authenticated`
  but now additionally require a non-anonymous session.

5. Notes
- Idempotent: every policy is DROP POLICY IF EXISTS then CREATE.
*/

-- helper predicate, inlined below in each policy for clarity
-- (select (auth.jwt()->>'is_anonymous')::boolean) is false

-- ============ profiles ============
DROP POLICY IF EXISTS "select_own_profile" ON public.profiles;
CREATE POLICY "select_own_profile" ON public.profiles FOR SELECT
TO authenticated
USING ((select (auth.jwt()->>'is_anonymous')::boolean) is false AND auth.uid() = id);

DROP POLICY IF EXISTS "insert_own_profile" ON public.profiles;
CREATE POLICY "insert_own_profile" ON public.profiles FOR INSERT
TO authenticated
WITH CHECK ((select (auth.jwt()->>'is_anonymous')::boolean) is false AND auth.uid() = id);

DROP POLICY IF EXISTS "update_own_profile" ON public.profiles;
CREATE POLICY "update_own_profile" ON public.profiles FOR UPDATE
TO authenticated
USING ((select (auth.jwt()->>'is_anonymous')::boolean) is false AND auth.uid() = id)
WITH CHECK ((select (auth.jwt()->>'is_anonymous')::boolean) is false AND auth.uid() = id);

DROP POLICY IF EXISTS "delete_own_profile" ON public.profiles;
CREATE POLICY "delete_own_profile" ON public.profiles FOR DELETE
TO authenticated
USING ((select (auth.jwt()->>'is_anonymous')::boolean) is false AND auth.uid() = id);

-- ============ projects ============
DROP POLICY IF EXISTS "select_own_projects" ON public.projects;
CREATE POLICY "select_own_projects" ON public.projects FOR SELECT
TO authenticated
USING ((select (auth.jwt()->>'is_anonymous')::boolean) is false AND auth.uid() = user_id);

DROP POLICY IF EXISTS "insert_own_projects" ON public.projects;
CREATE POLICY "insert_own_projects" ON public.projects FOR INSERT
TO authenticated
WITH CHECK ((select (auth.jwt()->>'is_anonymous')::boolean) is false AND auth.uid() = user_id);

DROP POLICY IF EXISTS "update_own_projects" ON public.projects;
CREATE POLICY "update_own_projects" ON public.projects FOR UPDATE
TO authenticated
USING ((select (auth.jwt()->>'is_anonymous')::boolean) is false AND auth.uid() = user_id)
WITH CHECK ((select (auth.jwt()->>'is_anonymous')::boolean) is false AND auth.uid() = user_id);

DROP POLICY IF EXISTS "delete_own_projects" ON public.projects;
CREATE POLICY "delete_own_projects" ON public.projects FOR DELETE
TO authenticated
USING ((select (auth.jwt()->>'is_anonymous')::boolean) is false AND auth.uid() = user_id);

-- ============ categories ============
DROP POLICY IF EXISTS "select_own_categories" ON public.categories;
CREATE POLICY "select_own_categories" ON public.categories FOR SELECT
TO authenticated
USING ((select (auth.jwt()->>'is_anonymous')::boolean) is false AND auth.uid() = user_id);

DROP POLICY IF EXISTS "insert_own_categories" ON public.categories;
CREATE POLICY "insert_own_categories" ON public.categories FOR INSERT
TO authenticated
WITH CHECK ((select (auth.jwt()->>'is_anonymous')::boolean) is false AND auth.uid() = user_id);

DROP POLICY IF EXISTS "update_own_categories" ON public.categories;
CREATE POLICY "update_own_categories" ON public.categories FOR UPDATE
TO authenticated
USING ((select (auth.jwt()->>'is_anonymous')::boolean) is false AND auth.uid() = user_id)
WITH CHECK ((select (auth.jwt()->>'is_anonymous')::boolean) is false AND auth.uid() = user_id);

DROP POLICY IF EXISTS "delete_own_categories" ON public.categories;
CREATE POLICY "delete_own_categories" ON public.categories FOR DELETE
TO authenticated
USING ((select (auth.jwt()->>'is_anonymous')::boolean) is false AND auth.uid() = user_id);

-- ============ tasks ============
DROP POLICY IF EXISTS "select_own_tasks" ON public.tasks;
CREATE POLICY "select_own_tasks" ON public.tasks FOR SELECT
TO authenticated
USING ((select (auth.jwt()->>'is_anonymous')::boolean) is false AND auth.uid() = user_id);

DROP POLICY IF EXISTS "insert_own_tasks" ON public.tasks;
CREATE POLICY "insert_own_tasks" ON public.tasks FOR INSERT
TO authenticated
WITH CHECK ((select (auth.jwt()->>'is_anonymous')::boolean) is false AND auth.uid() = user_id);

DROP POLICY IF EXISTS "update_own_tasks" ON public.tasks;
CREATE POLICY "update_own_tasks" ON public.tasks FOR UPDATE
TO authenticated
USING ((select (auth.jwt()->>'is_anonymous')::boolean) is false AND auth.uid() = user_id)
WITH CHECK ((select (auth.jwt()->>'is_anonymous')::boolean) is false AND auth.uid() = user_id);

DROP POLICY IF EXISTS "delete_own_tasks" ON public.tasks;
CREATE POLICY "delete_own_tasks" ON public.tasks FOR DELETE
TO authenticated
USING ((select (auth.jwt()->>'is_anonymous')::boolean) is false AND auth.uid() = user_id);

-- ============ task_categories (ownership via parent task) ============
DROP POLICY IF EXISTS "select_own_task_categories" ON public.task_categories;
CREATE POLICY "select_own_task_categories" ON public.task_categories FOR SELECT
TO authenticated
USING (
  (select (auth.jwt()->>'is_anonymous')::boolean) is false
  AND EXISTS (
    SELECT 1 FROM public.tasks
    WHERE tasks.id = task_categories.task_id AND tasks.user_id = auth.uid()
  )
);

DROP POLICY IF EXISTS "insert_own_task_categories" ON public.task_categories;
CREATE POLICY "insert_own_task_categories" ON public.task_categories FOR INSERT
TO authenticated
WITH CHECK (
  (select (auth.jwt()->>'is_anonymous')::boolean) is false
  AND EXISTS (
    SELECT 1 FROM public.tasks
    WHERE tasks.id = task_categories.task_id AND tasks.user_id = auth.uid()
  )
);

DROP POLICY IF EXISTS "delete_own_task_categories" ON public.task_categories;
CREATE POLICY "delete_own_task_categories" ON public.task_categories FOR DELETE
TO authenticated
USING (
  (select (auth.jwt()->>'is_anonymous')::boolean) is false
  AND EXISTS (
    SELECT 1 FROM public.tasks
    WHERE tasks.id = task_categories.task_id AND tasks.user_id = auth.uid()
  )
);

-- ============ subtasks ============
DROP POLICY IF EXISTS "select_own_subtasks" ON public.subtasks;
CREATE POLICY "select_own_subtasks" ON public.subtasks FOR SELECT
TO authenticated
USING ((select (auth.jwt()->>'is_anonymous')::boolean) is false AND auth.uid() = user_id);

DROP POLICY IF EXISTS "insert_own_subtasks" ON public.subtasks;
CREATE POLICY "insert_own_subtasks" ON public.subtasks FOR INSERT
TO authenticated
WITH CHECK ((select (auth.jwt()->>'is_anonymous')::boolean) is false AND auth.uid() = user_id);

DROP POLICY IF EXISTS "update_own_subtasks" ON public.subtasks;
CREATE POLICY "update_own_subtasks" ON public.subtasks FOR UPDATE
TO authenticated
USING ((select (auth.jwt()->>'is_anonymous')::boolean) is false AND auth.uid() = user_id)
WITH CHECK ((select (auth.jwt()->>'is_anonymous')::boolean) is false AND auth.uid() = user_id);

DROP POLICY IF EXISTS "delete_own_subtasks" ON public.subtasks;
CREATE POLICY "delete_own_subtasks" ON public.subtasks FOR DELETE
TO authenticated
USING ((select (auth.jwt()->>'is_anonymous')::boolean) is false AND auth.uid() = user_id);

-- ============ events ============
DROP POLICY IF EXISTS "select_own_events" ON public.events;
CREATE POLICY "select_own_events" ON public.events FOR SELECT
TO authenticated
USING ((select (auth.jwt()->>'is_anonymous')::boolean) is false AND auth.uid() = user_id);

DROP POLICY IF EXISTS "insert_own_events" ON public.events;
CREATE POLICY "insert_own_events" ON public.events FOR INSERT
TO authenticated
WITH CHECK ((select (auth.jwt()->>'is_anonymous')::boolean) is false AND auth.uid() = user_id);

DROP POLICY IF EXISTS "update_own_events" ON public.events;
CREATE POLICY "update_own_events" ON public.events FOR UPDATE
TO authenticated
USING ((select (auth.jwt()->>'is_anonymous')::boolean) is false AND auth.uid() = user_id)
WITH CHECK ((select (auth.jwt()->>'is_anonymous')::boolean) is false AND auth.uid() = user_id);

DROP POLICY IF EXISTS "delete_own_events" ON public.events;
CREATE POLICY "delete_own_events" ON public.events FOR DELETE
TO authenticated
USING ((select (auth.jwt()->>'is_anonymous')::boolean) is false AND auth.uid() = user_id);

-- ============ habits ============
DROP POLICY IF EXISTS "select_own_habits" ON public.habits;
CREATE POLICY "select_own_habits" ON public.habits FOR SELECT
TO authenticated
USING ((select (auth.jwt()->>'is_anonymous')::boolean) is false AND auth.uid() = user_id);

DROP POLICY IF EXISTS "insert_own_habits" ON public.habits;
CREATE POLICY "insert_own_habits" ON public.habits FOR INSERT
TO authenticated
WITH CHECK ((select (auth.jwt()->>'is_anonymous')::boolean) is false AND auth.uid() = user_id);

DROP POLICY IF EXISTS "update_own_habits" ON public.habits;
CREATE POLICY "update_own_habits" ON public.habits FOR UPDATE
TO authenticated
USING ((select (auth.jwt()->>'is_anonymous')::boolean) is false AND auth.uid() = user_id)
WITH CHECK ((select (auth.jwt()->>'is_anonymous')::boolean) is false AND auth.uid() = user_id);

DROP POLICY IF EXISTS "delete_own_habits" ON public.habits;
CREATE POLICY "delete_own_habits" ON public.habits FOR DELETE
TO authenticated
USING ((select (auth.jwt()->>'is_anonymous')::boolean) is false AND auth.uid() = user_id);

-- ============ habit_logs ============
DROP POLICY IF EXISTS "select_own_habit_logs" ON public.habit_logs;
CREATE POLICY "select_own_habit_logs" ON public.habit_logs FOR SELECT
TO authenticated
USING ((select (auth.jwt()->>'is_anonymous')::boolean) is false AND auth.uid() = user_id);

DROP POLICY IF EXISTS "insert_own_habit_logs" ON public.habit_logs;
CREATE POLICY "insert_own_habit_logs" ON public.habit_logs FOR INSERT
TO authenticated
WITH CHECK ((select (auth.jwt()->>'is_anonymous')::boolean) is false AND auth.uid() = user_id);

DROP POLICY IF EXISTS "delete_own_habit_logs" ON public.habit_logs;
CREATE POLICY "delete_own_habit_logs" ON public.habit_logs FOR DELETE
TO authenticated
USING ((select (auth.jwt()->>'is_anonymous')::boolean) is false AND auth.uid() = user_id);

-- ============ goals ============
DROP POLICY IF EXISTS "select_own_goals" ON public.goals;
CREATE POLICY "select_own_goals" ON public.goals FOR SELECT
TO authenticated
USING ((select (auth.jwt()->>'is_anonymous')::boolean) is false AND auth.uid() = user_id);

DROP POLICY IF EXISTS "insert_own_goals" ON public.goals;
CREATE POLICY "insert_own_goals" ON public.goals FOR INSERT
TO authenticated
WITH CHECK ((select (auth.jwt()->>'is_anonymous')::boolean) is false AND auth.uid() = user_id);

DROP POLICY IF EXISTS "update_own_goals" ON public.goals;
CREATE POLICY "update_own_goals" ON public.goals FOR UPDATE
TO authenticated
USING ((select (auth.jwt()->>'is_anonymous')::boolean) is false AND auth.uid() = user_id)
WITH CHECK ((select (auth.jwt()->>'is_anonymous')::boolean) is false AND auth.uid() = user_id);

DROP POLICY IF EXISTS "delete_own_goals" ON public.goals;
CREATE POLICY "delete_own_goals" ON public.goals FOR DELETE
TO authenticated
USING ((select (auth.jwt()->>'is_anonymous')::boolean) is false AND auth.uid() = user_id);

-- ============ notes ============
DROP POLICY IF EXISTS "select_own_notes" ON public.notes;
CREATE POLICY "select_own_notes" ON public.notes FOR SELECT
TO authenticated
USING ((select (auth.jwt()->>'is_anonymous')::boolean) is false AND auth.uid() = user_id);

DROP POLICY IF EXISTS "insert_own_notes" ON public.notes;
CREATE POLICY "insert_own_notes" ON public.notes FOR INSERT
TO authenticated
WITH CHECK ((select (auth.jwt()->>'is_anonymous')::boolean) is false AND auth.uid() = user_id);

DROP POLICY IF EXISTS "update_own_notes" ON public.notes;
CREATE POLICY "update_own_notes" ON public.notes FOR UPDATE
TO authenticated
USING ((select (auth.jwt()->>'is_anonymous')::boolean) is false AND auth.uid() = user_id)
WITH CHECK ((select (auth.jwt()->>'is_anonymous')::boolean) is false AND auth.uid() = user_id);

DROP POLICY IF EXISTS "delete_own_notes" ON public.notes;
CREATE POLICY "delete_own_notes" ON public.notes FOR DELETE
TO authenticated
USING ((select (auth.jwt()->>'is_anonymous')::boolean) is false AND auth.uid() = user_id);

-- ============ activity_logs ============
DROP POLICY IF EXISTS "select_own_activity_logs" ON public.activity_logs;
CREATE POLICY "select_own_activity_logs" ON public.activity_logs FOR SELECT
TO authenticated
USING ((select (auth.jwt()->>'is_anonymous')::boolean) is false AND auth.uid() = user_id);

DROP POLICY IF EXISTS "insert_own_activity_logs" ON public.activity_logs;
CREATE POLICY "insert_own_activity_logs" ON public.activity_logs FOR INSERT
TO authenticated
WITH CHECK ((select (auth.jwt()->>'is_anonymous')::boolean) is false AND auth.uid() = user_id);

DROP POLICY IF EXISTS "delete_own_activity_logs" ON public.activity_logs;
CREATE POLICY "delete_own_activity_logs" ON public.activity_logs FOR DELETE
TO authenticated
USING ((select (auth.jwt()->>'is_anonymous')::boolean) is false AND auth.uid() = user_id);

-- ============ ai_chats ============
DROP POLICY IF EXISTS "select_own_ai_chats" ON public.ai_chats;
CREATE POLICY "select_own_ai_chats" ON public.ai_chats FOR SELECT
TO authenticated
USING ((select (auth.jwt()->>'is_anonymous')::boolean) is false AND auth.uid() = user_id);

DROP POLICY IF EXISTS "insert_own_ai_chats" ON public.ai_chats;
CREATE POLICY "insert_own_ai_chats" ON public.ai_chats FOR INSERT
TO authenticated
WITH CHECK ((select (auth.jwt()->>'is_anonymous')::boolean) is false AND auth.uid() = user_id);

DROP POLICY IF EXISTS "update_own_ai_chats" ON public.ai_chats;
CREATE POLICY "update_own_ai_chats" ON public.ai_chats FOR UPDATE
TO authenticated
USING ((select (auth.jwt()->>'is_anonymous')::boolean) is false AND auth.uid() = user_id)
WITH CHECK ((select (auth.jwt()->>'is_anonymous')::boolean) is false AND auth.uid() = user_id);

DROP POLICY IF EXISTS "delete_own_ai_chats" ON public.ai_chats;
CREATE POLICY "delete_own_ai_chats" ON public.ai_chats FOR DELETE
TO authenticated
USING ((select (auth.jwt()->>'is_anonymous')::boolean) is false AND auth.uid() = user_id);

-- ============ ai_conversations ============
DROP POLICY IF EXISTS "select_own_ai_conversations" ON public.ai_conversations;
CREATE POLICY "select_own_ai_conversations" ON public.ai_conversations FOR SELECT
TO authenticated
USING ((select (auth.jwt()->>'is_anonymous')::boolean) is false AND auth.uid() = user_id);

DROP POLICY IF EXISTS "insert_own_ai_conversations" ON public.ai_conversations;
CREATE POLICY "insert_own_ai_conversations" ON public.ai_conversations FOR INSERT
TO authenticated
WITH CHECK ((select (auth.jwt()->>'is_anonymous')::boolean) is false AND auth.uid() = user_id);

DROP POLICY IF EXISTS "delete_own_ai_conversations" ON public.ai_conversations;
CREATE POLICY "delete_own_ai_conversations" ON public.ai_conversations FOR DELETE
TO authenticated
USING ((select (auth.jwt()->>'is_anonymous')::boolean) is false AND auth.uid() = user_id);
