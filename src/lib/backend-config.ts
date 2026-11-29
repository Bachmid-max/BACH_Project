type Environment = Record<string, string | undefined>;

// Only public connection settings may fall back to Vite's build-time values.
// No service-role key is needed for public reads or authenticated admin writes.
export function resolveBackendConfig(runtime: Environment, publicBuild: Environment) {
  const url = runtime['SUPABASE_URL']?.trim() || publicBuild['VITE_SUPABASE_URL']?.trim();
  const key = runtime['SUPABASE_PUBLISHABLE_KEY']?.trim()
    || publicBuild['VITE_SUPABASE_PUBLISHABLE_KEY']?.trim()
    || publicBuild['VITE_SUPABASE_ANON_KEY']?.trim();

  if (!url || !key) throw new Error('Penyimpanan belum tersedia.');
  if (key.startsWith('sb_secret_')) throw new Error('Konfigurasi kunci publik tidak valid.');
  return { url: url.replace(/\/+$/, ''), key };
}