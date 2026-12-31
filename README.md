# Tommy Oliver

Tommy Oliver is a private productivity workspace built with React, TypeScript, Vite and Supabase.

## Local setup

1. Copy `.env.example` to `.env.local` and fill in only the public Supabase URL and anon key.
2. Run `npm install` and then `npm run dev`.
3. Apply the migrations in `supabase/migrations` to the connected Supabase project.
4. Deploy the text assistant and set its server-only secret:

   ```sh
   supabase functions deploy ai-assistant
   supabase secrets set OPENAI_API_KEY=... OPENAI_MODEL=gpt-4o-mini
   ```

The OpenAI key must stay in Supabase Function secrets. Never add it to `.env.local`, frontend code, or Git.

## Version control

The project is linked to `https://github.com/abisubi/tommyoliver.git`. Before saving a change:

```sh
git status
git add .
git commit -m "Describe the change"
git push -u origin main
```

`.env`, `.env.local`, `node_modules`, and build output are ignored. Review `git diff` before committing and never commit secrets.

## Restore an earlier working version

To inspect saved versions:

```sh
git log --oneline --decorate -10
```

To restore the files from an earlier commit while keeping a safety branch:

```sh
git switch -c restore-before-change
git restore --source=<commit> --worktree --staged .
```

If that version is confirmed as the new baseline, commit it on a new branch first. Avoid rewriting shared history until you have verified the app and database migrations.
