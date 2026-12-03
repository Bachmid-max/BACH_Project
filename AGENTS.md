<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Application architecture
- Keep the corporate redesign in shared semantic CSS tokens and presentation markup; public pages, auth and administration share these styles without changing data or authentication logic.
- Maintain the sitemap with required per-route staticData.sitemap decisions and a root XML server handler; derive static paths from the router and paginate public service slugs without privileged credentials or generated lastmod dates so it tracks available public pages.
- Store category discounts separately from base prices and use shared pricing helpers for category and detail displays; this preserves original prices when discounts are removed.
- Public content uses a shared query backed by a server publishable client; periodic refresh keeps customer content current without browser persistence.
- Admin sign-in is email/password only with public signup disabled; check the existing owner account before admin navigation and in server functions, with database role checks pinned independently to the confirmed owner account so other accounts cannot gain admin access.
- Keep page bodies in public leaf routes and management under the client-only authenticated layout to avoid SSR session redirect loops.
- Resolve missing server connection settings from build-time public settings before SSR and auth middleware; Netlify functions do not inherit Vite environment variables, and privileged keys must never be used as public configuration.
- Use the existing Nitro integration with the Netlify preset in Netlify CI; preserve the Lovable target and avoid SPA redirects that bypass SSR and server functions.
- Service detail pages live at /layanan/$slug (src/routes/layanan_.$slug.tsx) and read services.slug + services.items (jsonb list of name/description/price_min/price_max, null prices render "Hubungi Kami"); why: admin edits sub-services and price ranges without code changes.
- Bundle brand images locally (not lovable-assets CDN pointers): the site is also hosted on Netlify, where /__l5e asset URLs 404.
