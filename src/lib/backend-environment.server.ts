import { resolveBackendConfig } from './backend-config';

export function configureBackendEnvironment() {
  const config = resolveBackendConfig(process.env, {
    VITE_SUPABASE_URL: import.meta.env['VITE_SUPABASE_URL'],
    VITE_SUPABASE_PUBLISHABLE_KEY: import.meta.env['VITE_SUPABASE_PUBLISHABLE_KEY'],
    VITE_SUPABASE_ANON_KEY: import.meta.env['VITE_SUPABASE_ANON_KEY'],
  });
  // Netlify does not automatically expose Vite's build-time variables to functions.
  // Supply missing public settings before the generated auth middleware runs.
  process.env['SUPABASE_URL'] ||= config.url;
  process.env['SUPABASE_PUBLISHABLE_KEY'] ||= config.key;
  return config;
}