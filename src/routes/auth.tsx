import { createFileRoute, Link, useNavigate } from '@tanstack/react-router';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Brand } from '@/components/bach/site';
import { Button } from '@/components/ui/button';
import { pageHead } from '@/lib/business';
import { isOwnerAccount, isOwnerEmail } from '@/lib/owner-access';

export const Route = createFileRoute('/auth')({
 staticData: { sitemap: false },
 head: () => ({ meta: [...pageHead('Login Admin', 'Akses aman pengelolaan BACH Multi Services.').meta, { name: 'robots', content: 'noindex' }] }),
 component: Auth,
});

function Auth() {
 const navigate = useNavigate();
 const queryClient = useQueryClient();
 const [mode, setMode] = useState<'login' | 'reset'>('login');
 const [busy, setBusy] = useState(false);
 const [note, setNote] = useState('');
 const { data: user } = useQuery({ queryKey: ['auth-user'], queryFn: async () => {
  const { data } = await supabase.auth.getUser();
  return data.user;
 }});

 async function signOut() {
  await queryClient.cancelQueries();
  queryClient.clear();
  await supabase.auth.signOut();
  await navigate({ to: '/auth', replace: true });
 }

 async function submit(e: React.FormEvent<HTMLFormElement>) {
  e.preventDefault();
  setBusy(true);
  setNote('');
  const form = new FormData(e.currentTarget);
  const email = String(form.get('email')).trim();
  const password = String(form.get('password') ?? '');
  try {
   if (!isOwnerEmail(email)) throw new Error('Akses admin hanya untuk akun pemilik.');
   if (mode === 'reset') {
    const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${window.location.origin}/reset-password` });
    if (error) throw error;
    setNote('Periksa email Anda untuk tautan pengaturan ulang kata sandi.');
   } else {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw new Error('Email atau kata sandi tidak sesuai.');
    if (!isOwnerAccount(data.user)) {
     await signOut();
     throw new Error('Akses admin hanya untuk akun pemilik.');
    }
    await navigate({ to: '/admin' });
   }
  } catch (error) {
   setNote(error instanceof Error ? error.message : 'Tidak dapat masuk. Coba kembali.');
  } finally { setBusy(false); }
 }

 return <div className="auth-page"><div className="auth-panel">
  <Link to="/"><Brand /></Link>
  <h1>{mode === 'reset' ? 'Lupa Kata Sandi' : 'Login Admin'}</h1>
  <p>Kelola layanan dan informasi BACH Multi Services.</p>
  {user ? <>
   <p>{isOwnerAccount(user) ? `Anda sudah masuk sebagai ${user.email}.` : 'Akses admin hanya untuk akun pemilik.'}</p>
   {isOwnerAccount(user) && <Button asChild className="w-full"><Link to="/admin">Buka Dashboard</Link></Button>}
   <Button variant="ghost" className="w-full mt-3" onClick={signOut}>Keluar</Button>
  </> : <>
   <form onSubmit={submit} className="form-stack">
    <label>Email<input name="email" type="email" className="field" autoComplete="email" required /></label>
    {mode !== 'reset' && <label>Kata sandi<input name="password" type="password" className="field" autoComplete="current-password" minLength={8} required /></label>}
    <Button disabled={busy} type="submit">{busy ? 'Memproses…' : mode === 'reset' ? 'Kirim Tautan Reset' : 'Masuk'}</Button>
   </form>
   <div className="auth-providers"><Button variant="link" disabled={busy} onClick={() => { setMode(mode === 'reset' ? 'login' : 'reset'); setNote(''); }}>{mode === 'reset' ? 'Kembali ke login' : 'Lupa kata sandi?'}</Button></div>
  </>}
  <div className="auth-note" role="status">{note}</div>
  <Link to="/" className="text-sm text-muted-foreground">← Kembali ke website</Link>
 </div></div>;
}
