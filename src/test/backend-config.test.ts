import { describe, expect, it } from 'vitest';
import { resolveBackendConfig } from '@/lib/backend-config';

describe('Netlify backend configuration', () => {
  it('supports SSR when only Vite public connection settings were supplied at build time', () => {
    expect(resolveBackendConfig({}, {
      VITE_SUPABASE_URL: 'https://backend.example.test/',
      VITE_SUPABASE_PUBLISHABLE_KEY: 'sb_publishable_test',
    })).toEqual({ url: 'https://backend.example.test', key: 'sb_publishable_test' });
  });
  it('preserves explicit server settings for the deployed backend', () => {
    expect(resolveBackendConfig({ SUPABASE_URL: 'https://runtime.example.test', SUPABASE_PUBLISHABLE_KEY: 'sb_publishable_runtime' }, {
      VITE_SUPABASE_URL: 'https://build.example.test', VITE_SUPABASE_PUBLISHABLE_KEY: 'sb_publishable_build',
    })).toEqual({ url: 'https://runtime.example.test', key: 'sb_publishable_runtime' });
  });
  it('supports the legacy public anon key without needing an admin secret', () => {
    expect(resolveBackendConfig({}, { VITE_SUPABASE_URL: 'https://backend.example.test', VITE_SUPABASE_ANON_KEY: 'public-anon-key' }).key).toBe('public-anon-key');
  });
  it('does not substitute fake storage when no backend is configured', () => {
    expect(() => resolveBackendConfig({}, {})).toThrow('Penyimpanan belum tersedia.');
  });
  it('rejects a privileged key as a public connection setting', () => {
    expect(() => resolveBackendConfig({}, { VITE_SUPABASE_URL: 'https://backend.example.test', VITE_SUPABASE_PUBLISHABLE_KEY: 'sb_secret_test' })).toThrow('Konfigurasi kunci publik tidak valid.');
  });
});