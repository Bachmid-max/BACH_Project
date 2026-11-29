import { afterEach, describe, expect, it, vi } from 'vitest';
import { configureBackendEnvironment } from '@/lib/backend-environment.server';

afterEach(() => vi.unstubAllEnvs());

describe('Server environment for SSR and authenticated functions', () => {
  it('populates the settings expected by generated auth middleware without runtime secrets', () => {
    vi.stubEnv('SUPABASE_URL', undefined);
    vi.stubEnv('SUPABASE_PUBLISHABLE_KEY', undefined);
    vi.stubEnv('VITE_SUPABASE_URL', 'https://netlify-backend.example.test');
    vi.stubEnv('VITE_SUPABASE_PUBLISHABLE_KEY', 'sb_publishable_netlify');
    const config = configureBackendEnvironment();
    expect(config).toEqual({ url: 'https://netlify-backend.example.test', key: 'sb_publishable_netlify' });
    expect(process.env['SUPABASE_URL']).toBe('https://netlify-backend.example.test');
    expect(process.env['SUPABASE_PUBLISHABLE_KEY']).toBe('sb_publishable_netlify');
  });

  it('keeps explicit runtime settings intact across successive requests', () => {
    vi.stubEnv('SUPABASE_URL', 'https://runtime-backend.example.test');
    vi.stubEnv('SUPABASE_PUBLISHABLE_KEY', 'sb_publishable_runtime');
    vi.stubEnv('VITE_SUPABASE_URL', 'https://build-backend.example.test');
    vi.stubEnv('VITE_SUPABASE_PUBLISHABLE_KEY', 'sb_publishable_build');
    configureBackendEnvironment();
    configureBackendEnvironment();
    expect(process.env['SUPABASE_URL']).toBe('https://runtime-backend.example.test');
    expect(process.env['SUPABASE_PUBLISHABLE_KEY']).toBe('sb_publishable_runtime');
  });
});