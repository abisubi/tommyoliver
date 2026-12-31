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

## Security and launch checklist

- `VITE_SUPABASE_ANON_KEY` is the public Supabase client key; it is safe to ship only because every table has RLS. Never put a Supabase service-role key, OpenAI key, or private credential in `VITE_*` variables.
- Configure `VITE_SITE_URL` and replace the placeholder domain in `public/sitemap.xml` and `public/robots.txt` before launch.
- The included `_headers` enables HSTS, clickjacking protection, MIME sniffing protection, a restrictive content policy, and reduced browser permissions. The `_redirects` file redirects HTTP requests to HTTPS on hosts that support Netlify-style redirects.
- Analytics is opt-in through the cookie consent banner and loads only when `VITE_ANALYTICS_DOMAIN` is configured.
- The social preview and favicon are SVG assets. No raster images are currently used, so there are no uncompressed content images or missing image alt attributes.
- Run `npm run build` and audit the deployed site with Lighthouse before launch. Fix any hosting-specific CSP or redirect warnings reported by the deployment platform.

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
