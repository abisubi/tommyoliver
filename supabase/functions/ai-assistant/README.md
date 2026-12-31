# Tommy Oliver AI assistant

Deploy with the Supabase CLI and configure the secrets on the server:

```sh
supabase functions deploy ai-assistant
supabase secrets set OPENAI_API_KEY=... OPENAI_MODEL=gpt-4o-mini
```

The browser only invokes this function. It never receives `OPENAI_API_KEY`. The function validates the caller's Supabase session and queries workspace tables through the caller's RLS-scoped token before sending a compact context to the provider.
