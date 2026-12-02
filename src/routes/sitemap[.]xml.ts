import { createFileRoute } from '@tanstack/react-router';
import { getRouterInstance } from '@tanstack/react-start';
import {
  SITEMAP_BASE_URL, isSitemapRouteIncluded, sitemapPathForLocation,
  sitemapServiceSlugs, sitemapStaticPaths, sitemapXML, type SitemapEntry,
} from '@/lib/sitemap';

export const Route = createFileRoute('/sitemap.xml')({
  staticData: { sitemap: false },
  server: {
    handlers: {
      GET: async () => {
        try {
          const router = await getRouterInstance();
          const entries: SitemapEntry[] = sitemapStaticPaths(router).map(path => ({ path }));
          const routeId = '/layanan_/$slug';
          if (isSitemapRouteIncluded(router.routesById[routeId])) {
            const { configureBackendEnvironment } = await import('@/lib/backend-environment.server');
            const { createClient } = await import('@supabase/supabase-js');
            const { url, key } = configureBackendEnvironment();
            const db = createClient(url, key, {
              auth: { persistSession: false, autoRefreshToken: false },
              global: { fetch: (input, init) => {
                const headers = new Headers(init?.headers);
                if (key.startsWith('sb_') && headers.get('Authorization') === `Bearer ${key}`) headers.delete('Authorization');
                headers.set('apikey', key);
                return fetch(input, { ...init, headers });
              } },
            });
            // All service rows are public, matching the detail-page content source.
            const slugs = await sitemapServiceSlugs(async (from, to) =>
              db.from('services').select('slug').order('id').range(from, to));
            for (const slug of slugs) {
              const location = router.buildLocation({ to: '/layanan/$slug', params: { slug }, search: () => ({}), hash: '' });
              const path = sitemapPathForLocation(router, location, routeId);
              if (path) entries.push({ path });
            }
          }
          if (entries.length === 0) return new Response('Sitemap belum tersedia.', { status: 404, headers: { 'Cache-Control': 'no-store' } });
          return new Response(sitemapXML(SITEMAP_BASE_URL, entries), {
            status: 200,
            headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
          });
        } catch {
          // Never serve a successful but incomplete sitemap when the public source fails.
          return new Response('Sitemap gagal dimuat. Silakan coba kembali.', { status: 503, headers: { 'Cache-Control': 'no-store' } });
        }
      },
    },
  },
});