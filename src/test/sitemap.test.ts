import { QueryClient } from '@tanstack/react-query';
import { createRouter } from '@tanstack/react-router';
import { describe, expect, it } from 'vitest';
import { routeTree } from '@/routeTree.gen';
import { SITEMAP_BASE_URL, sitemapPathForLocation, sitemapServiceSlugs, sitemapStaticPaths, sitemapXML } from '@/lib/sitemap';

describe('BACH sitemap', () => {
  it('includes all public static pages and excludes login, reset and admin', () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(sitemapStaticPaths(router)).toEqual(['/', '/harga', '/kontak', '/layanan', '/portofolio', '/tentang']);
  });

  it('includes existing service detail destinations', () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    const location = router.buildLocation({ to: '/layanan/$slug', params: { slug: 'service-hp' }, search: () => ({}), hash: '' });
    expect(sitemapPathForLocation(router, location, '/layanan_/$slug')).toBe('/layanan/service-hp');
  });

  it('uses the official HTTPS domain and valid XML without invented modification dates', () => {
    const xml = sitemapXML(SITEMAP_BASE_URL, [{ path: '/' }, { path: '/layanan/service-hp' }]);
    const document = new DOMParser().parseFromString(xml, 'application/xml');
    expect(document.querySelector('parsererror')).toBeNull();
    expect(document.documentElement.namespaceURI).toBe('http://www.sitemaps.org/schemas/sitemap/0.9');
    expect(Array.from(document.querySelectorAll('loc'), node => node.textContent)).toEqual([
      'https://bachmultiservices.my.id/', 'https://bachmultiservices.my.id/layanan/service-hp',
    ]);
    expect(document.querySelector('lastmod')).toBeNull();
  });

  it('reads multiple public batches including records beyond the first thousand', async () => {
    const ranges: number[][] = [];
    const slugs = await sitemapServiceSlugs(async (from, to) => {
      ranges.push([from, to]);
      return { data: from === 0 ? Array.from({ length: 1000 }, (_, i) => ({ slug: `service-${i}` })) : from === 1000 ? [{ slug: 'last-service' }] : [], error: null };
    });
    expect(slugs).toHaveLength(1001);
    expect(slugs.at(-1)).toBe('last-service');
    expect(ranges).toEqual([[0, 999], [1000, 1999], [1001, 2000]]);
  });

  it('rejects a later query failure instead of returning partial entries', async () => {
    await expect(sitemapServiceSlugs(async from => from === 0
      ? { data: [{ slug: 'service-hp' }], error: null }
      : { data: null, error: new Error('Public query failed') })).rejects.toThrow('Public query failed');
  });
});