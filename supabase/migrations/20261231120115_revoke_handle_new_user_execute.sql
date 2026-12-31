/*
# Harden handle_new_user: no direct execution by clients

1. What this does
- Removes the automatic "anyone can execute" privilege that Postgres grants to
  every new function. Neither signed-out visitors nor signed-in users can call
  `public.handle_new_user()` through the REST API anymore.

2. Why SECURITY DEFINER stays
- The function must still run automatically when a new account row is created
  (to insert the matching profile). Triggers execute as the function owner and
  do not require EXECUTE privileges, so removing client execution rights does
  not affect sign-ups at all.

3. Security changes
- REVOKE EXECUTE ... FROM PUBLIC, anon, authenticated on public.handle_new_user().
- No policies, tables, or data are changed.

4. Notes
- Idempotent; safe to re-run.
*/

REVOKE EXECUTE ON FUNCTION public.handle_new_user() FROM PUBLIC;
REVOKE EXECUTE ON FUNCTION public.handle_new_user() FROM anon, authenticated;
