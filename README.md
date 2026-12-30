# Oryz Cinema

Based on yooashuu/oryz-stream main 594c62f. Keep your existing Supabase project, environment settings and TMDB credentials. No schema change is required for this update.

## Run locally

Use Node 24 and run `npm ci`. Set TMDB_ACCESS_TOKEN (or TMDB_API_KEY), NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY in .env.local. Keep the TMDB token server-side. Run `npm run dev` and open http://localhost:3000. See SECURITY.md before deploying.

## Change the player list

Edit config.yaml at the project root. The first enabled server is the default. To run one server, keep one block and delete the others or add `enabled: false` under their ids. The menu and server notice disappear with a single active entry. To run ten, duplicate blocks until ten are enabled. Use a unique id and your own embeddable HTTPS URLs for each provider.

```yaml
servers:
  - id: cinema
    name: Main player
    movie: "https://player.example.com/movie/{id}"
    tv: "https://player.example.com/tv/{id}/{season}/{episode}"
    resumeParam: progress
```

Replace the example domain. Use {id} for the TMDB ID and {season} and {episode} for TV numbers. Query strings work too. Optional resumeParam names the query parameter for the saved position in seconds. Optional tracker accepts cinemaos, screenscape or none (default). Use a tracker only when the provider supports that exact postMessage protocol. Other protocols need their own integration. Browser-visible URL templates must contain no secrets. Providers must allow embedding on your domain.

Restart the dev server after editing. Production reads these values during the build. Run `node --test player.test.mjs` and `npm run build` then redeploy. On Vercel, commit config.yaml and deploy the new revision. Changing YAML on a running production instance alone does not update the compiled client.

## Verify before release

Check a movie and TV episode on every enabled provider, including fullscreen, provider switching and resume where supported. Check Google sign-in, library, search and mobile navigation against your own deployment. Use the existing deployment environment and do not commit .env.local.
