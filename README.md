# Screenshot Perfect

Implement exactly the screenshot and nothing else

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/fdf35ffd-85b0-4c48-aa79-007e54b91c8a).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Netlify

`netlify.toml` builds with the existing Nitro Netlify adapter, publishes `dist`,
and deploys the generated SSR function from `.netlify/functions-internal`.
Do not add a redirect to `index.html`: public pages and admin operations require
the server function.

Public connection settings (`VITE_SUPABASE_URL` and
`VITE_SUPABASE_PUBLISHABLE_KEY`) are compiled from the existing environment at
build time. SSR and authenticated functions fall back to those public settings
when Netlify has no runtime `SUPABASE_URL` / `SUPABASE_PUBLISHABLE_KEY`.
Explicit runtime settings still take priority. Never put a privileged key in a
`VITE_` variable. The existing hosted database, content, RLS, and owner role are
preserved; no in-memory or browser-only substitute is used for durable storage.

For a new Netlify domain, its public `/auth` and `/reset-password` URLs must be
allowed in the existing auth service's redirect configuration. This is required
for confirmation, recovery, and social sign-in; it does not affect public SSR.
