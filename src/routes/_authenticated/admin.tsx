import { createFileRoute, Link, redirect, useNavigate } from '@tanstack/react-router';
import { useServerFn } from '@tanstack/react-start';
import { useSuspenseQuery, useQueryClient, queryOptions } from '@tanstack/react-query';
import { Fragment, useState } from 'react';
import { Plus, Pencil, Trash2, Save, LogOut, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { toast } from 'sonner';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Brand } from '@/components/bach/site';
import { contentOptions, adminAccess } from '@/lib/content.functions';
import { saveAdminContent } from '@/lib/admin.functions';
import { pageHead, rupiah, type ServiceItem } from '@/lib/business';

const accessOptions = queryOptions({ queryKey: ['admin-access'], queryFn: () => adminAccess() });
export const Route = createFileRoute('/_authenticated/admin')({
 staticData: { sitemap: false },
 head: () => ({ meta: [...pageHead('Dashboard Admin', 'Pengelolaan layanan, harga, dan konten BACH Multi Services.').meta, { name: 'robots', content: 'noindex' }] }),
 loader: async ({ context }) => { const allowed = await context.queryClient.fetchQuery(accessOptions); if (!allowed) throw redirect({ to: '/auth' }); await context.queryClient.ensureQueryData(contentOptions); },
 component: Admin,
});

type Tab = 'services' | 'portfolio' | 'testimonials' | 'site_copy' | 'site_settings';
const tabs = [
 { id: 'services', label: 'Layanan & Harga' },
 { id: 'portfolio', label: 'Portofolio' },
 { id: 'testimonials', label: 'Testimoni' },
 { id: 'site_copy', label: 'Teks Website' },
 { id: 'site_settings', label: 'Informasi Website' },
] as const;
type Field = { key: string; label: string; type?: 'textarea' | 'number' | 'select'; options?: string[]; section?: string };
const fields: Record<Tab, Field[]> = {
 services: [
   { key: 'discount_percent', label: 'Diskon kategori & seluruh rincian (%)', type: 'number' },
  { key: 'name', label: 'Nama layanan' }, { key: 'slug', label: 'Alamat halaman rincian (huruf kecil & tanda hubung, mis. service-hp)' }, { key: 'description', label: 'Deskripsi', type: 'textarea' }, { key: 'price', label: 'Harga (Rupiah)', type: 'number' }, { key: 'tasks', label: 'Daftar pekerjaan (satu per baris)', type: 'textarea' }, { key: 'icon', label: 'Ikon', type: 'select', options: ['laptop', 'phone', 'excel', 'academic', 'web'] }, { key: 'position', label: 'Urutan', type: 'number' },
 ],
 portfolio: [
  { key: 'title', label: 'Judul proyek' }, { key: 'category', label: 'Kategori' }, { key: 'description', label: 'Deskripsi', type: 'textarea' }, { key: 'image_url', label: 'URL foto (https, opsional)' }, { key: 'position', label: 'Urutan', type: 'number' },
 ],
 testimonials: [
  { key: 'name', label: 'Nama pelanggan' }, { key: 'detail', label: 'Keterangan (opsional)' }, { key: 'quote', label: 'Testimoni', type: 'textarea' }, { key: 'position', label: 'Urutan', type: 'number' },
 ],
 site_copy: [
  { key: 'hero_badge', label: 'Teks lencana pembuka', section: 'Pembuka Beranda' },
  { key: 'hero_title', label: 'Judul pembuka — nama bisnis' },
  { key: 'hero_title_middle', label: 'Judul pembuka — baris kedua' },
  { key: 'hero_title_highlight', label: 'Judul pembuka — baris biru' },
  { key: 'hero_description', label: 'Deskripsi pembuka', type: 'textarea' },
  { key: 'hero_primary_button', label: 'Tombol utama' },
  { key: 'hero_secondary_button', label: 'Tombol konsultasi' },
  { key: 'hero_trust_1', label: 'Kepercayaan 1' },
  { key: 'hero_trust_2', label: 'Kepercayaan 2' },
  { key: 'hero_trust_3', label: 'Kepercayaan 3' },
  { key: 'services_eyebrow', label: 'Label kecil', section: 'Bagian Layanan di Beranda' },
  { key: 'services_title', label: 'Judul' },
  { key: 'services_description', label: 'Deskripsi', type: 'textarea' },
  { key: 'services_link_label', label: 'Teks tautan semua layanan' },
  { key: 'benefits_eyebrow', label: 'Label kecil', section: 'Keunggulan di Beranda' },
  { key: 'benefits_title', label: 'Judul — baris pertama' },
  { key: 'benefits_title_second', label: 'Judul — baris kedua' },
  { key: 'benefit_1_title', label: 'Keunggulan 1 — judul' },
  { key: 'benefit_1_description', label: 'Keunggulan 1 — deskripsi', type: 'textarea' },
  { key: 'benefit_2_title', label: 'Keunggulan 2 — judul' },
  { key: 'benefit_2_description', label: 'Keunggulan 2 — deskripsi', type: 'textarea' },
  { key: 'benefit_3_title', label: 'Keunggulan 3 — judul' },
  { key: 'benefit_3_description', label: 'Keunggulan 3 — deskripsi', type: 'textarea' },
  { key: 'testimonials_eyebrow', label: 'Label kecil', section: 'Testimoni di Beranda' },
  { key: 'testimonials_title', label: 'Judul' },
  { key: 'contact_eyebrow', label: 'Label kecil', section: 'Ajakan Menghubungi' },
  { key: 'contact_title', label: 'Judul' },
  { key: 'contact_description', label: 'Deskripsi', type: 'textarea' },
  { key: 'contact_button', label: 'Teks tombol' },
  { key: 'service_price_label', label: 'Label harga layanan', section: 'Teks Layanan & Footer' },
  { key: 'service_consultation_button', label: 'Tombol konsultasi layanan' },
  { key: 'footer_description', label: 'Deskripsi footer', type: 'textarea' },
  { key: 'services_page_title', label: 'Judul halaman Layanan', section: 'Halaman Layanan & Harga' },
  { key: 'services_page_description', label: 'Deskripsi halaman Layanan', type: 'textarea' },
  { key: 'pricing_page_title', label: 'Judul halaman Harga' },
  { key: 'pricing_page_description', label: 'Deskripsi halaman Harga', type: 'textarea' },
  { key: 'pricing_note', label: 'Catatan harga', type: 'textarea' },
  { key: 'portfolio_page_title', label: 'Judul halaman', section: 'Halaman Portofolio' },
  { key: 'portfolio_page_description', label: 'Deskripsi halaman', type: 'textarea' },
  { key: 'portfolio_empty_title', label: 'Judul saat portofolio kosong' },
  { key: 'portfolio_empty_description', label: 'Deskripsi saat portofolio kosong', type: 'textarea' },
  { key: 'about_page_title', label: 'Judul halaman', section: 'Halaman Tentang' },
  { key: 'about_page_description', label: 'Deskripsi halaman', type: 'textarea' },
  { key: 'about_professional_title', label: 'Nilai 1 — judul' },
  { key: 'about_professional_description', label: 'Nilai 1 — deskripsi', type: 'textarea' },
  { key: 'about_open_title', label: 'Nilai 2 — judul' },
  { key: 'about_open_description', label: 'Nilai 2 — deskripsi', type: 'textarea' },
  { key: 'contact_page_title', label: 'Judul halaman', section: 'Halaman Kontak' },
  { key: 'contact_page_description', label: 'Deskripsi halaman', type: 'textarea' },
 ],
 site_settings: [
  { key: 'business_name', label: 'Nama bisnis' }, { key: 'whatsapp', label: 'Nomor WhatsApp' }, { key: 'address', label: 'Alamat', type: 'textarea' }, { key: 'tagline', label: 'Tagline' }, { key: 'about', label: 'Tentang bisnis', type: 'textarea' },
 ],
};

const isSettingsTab = (tab: Tab) => tab === 'site_settings' || tab === 'site_copy';

function Admin() {
 const { data: allowed } = useSuspenseQuery(accessOptions);
 const { data } = useSuspenseQuery(contentOptions);
 const queryClient = useQueryClient();
 const navigate = useNavigate();
 const save = useServerFn(saveAdminContent);
 const [tab, setTab] = useState<Tab>('services');
 const [editing, setEditing] = useState<Record<string, unknown> | null>(null);
 const [busy, setBusy] = useState(false);
 const [deleteId, setDeleteId] = useState<string | null>(null);
 const rows = isSettingsTab(tab) ? [] : data[tab];

 async function signout() { await queryClient.cancelQueries(); queryClient.clear(); await supabase.auth.signOut(); await navigate({ to: '/auth', replace: true }); }
 async function remove(id: string) {
  setBusy(true);
  try { await save({ data: { table: tab, action: 'delete', id, values: {} } }); await queryClient.invalidateQueries({ queryKey: ['content'] }); setDeleteId(null); setEditing(null); toast.success('Data berhasil dihapus.'); }
  catch (error) { toast.error(error instanceof Error ? error.message : 'Gagal menghapus.'); }
  finally { setBusy(false); }
 }

 return <>
  <header className="admin-header"><div className="container"><Link to="/"><Brand /></Link><div className="admin-actions"><Button asChild variant="outline" size="sm"><Link to="/">Website<ArrowUpRight /></Link></Button><Button variant="ghost" size="sm" onClick={signout}><LogOut />Keluar</Button></div></div></header>
  <main className="container">
   <div className="page-heading"><span className="eyebrow">PENGELOLAAN WEBSITE</span><h1>Dashboard Admin</h1></div>
   {!allowed ? <div className="empty-state"><ShieldCheck size={40} /><h3>Akun ini bukan admin</h3><p>Masuk menggunakan akun pemilik yang sudah dikonfirmasi untuk mengelola website.</p><Button onClick={signout}>Keluar & Ganti Akun</Button></div> : <>
    <div className="admin-tabs">{tabs.map(item => <Button key={item.id} variant={tab === item.id ? 'default' : 'outline'} onClick={() => { setTab(item.id); setEditing(null); setDeleteId(null); }}>{item.label}</Button>)}</div>
    <div className="admin-layout">
     <div>
      {!isSettingsTab(tab) && <Button onClick={() => { setEditing({ position: rows.length + 1, icon: 'laptop' }); setDeleteId(null); }}><Plus />Tambah {tab === 'services' ? 'Layanan' : tab === 'portfolio' ? 'Portofolio' : 'Testimoni'}</Button>}
      <div className="admin-list">
       {rows.length === 0 && !isSettingsTab(tab) && <p className="text-muted-foreground mt-6">Belum ada data.</p>}
       {rows.map(row => <div className="admin-row" key={row.id}><div><strong>{'title' in row ? row.title : row.name}</strong>{'price' in row && <small>{rupiah(row.price)}</small>}</div><div className="admin-actions"><Button variant="ghost" size="icon" aria-label={`Edit ${'title' in row ? row.title : row.name}`} onClick={() => { setEditing({ ...row }); setDeleteId(null); }}><Pencil /></Button><Button variant="ghost" size="icon" aria-label={`Hapus ${'title' in row ? row.title : row.name}`} onClick={() => setDeleteId(row.id)}><Trash2 /></Button></div></div>)}
      </div>
      {deleteId && <div className="admin-editor mt-6"><h3>Hapus data ini?</h3><p className="text-muted-foreground">Data yang dihapus tidak dapat dipulihkan.</p><div className="admin-actions"><Button variant="destructive" disabled={busy} onClick={() => remove(deleteId)}>Ya, Hapus</Button><Button variant="outline" onClick={() => setDeleteId(null)}>Batal</Button></div></div>}
      {tab === 'site_copy' && <p className="text-muted-foreground leading-8">Ubah kata-kata pada pembuka dan bagian utama website. Perubahan tampil di halaman pelanggan setelah disimpan.</p>}
      {tab === 'site_settings' && <p className="text-muted-foreground leading-8">Perubahan informasi website akan ditampilkan pada halaman pelanggan setelah disimpan.</p>}
     </div>
     {(editing || isSettingsTab(tab)) && <form key={`${tab}-${String(editing?.['id'] ?? 'new')}`} className="admin-editor form-stack" onSubmit={async event => {
      event.preventDefault();
      const form = new FormData(event.currentTarget);
      const values: Record<string, unknown> = {};
      if (tab === 'services') values['items'] = JSON.parse(String(form.get('items') ?? '[]'));
      for (const field of fields[tab]) values[field.key] = field.key === 'tasks' ? String(form.get(field.key)).split('\n').map(task => task.trim()).filter(Boolean) : String(form.get(field.key) ?? '');
      setBusy(true);
      try {
       const id = editing?.['id'];
       await save({ data: { table: tab, action: 'save', values, ...(typeof id === 'string' ? { id } : {}) } });
       await queryClient.invalidateQueries({ queryKey: ['content'] });
       setEditing(null);
       toast.success('Perubahan berhasil disimpan.');
      } catch (error) { toast.error(error instanceof Error ? error.message : 'Perubahan gagal disimpan.'); }
      finally { setBusy(false); }
     }}>
      <h2>{tab === 'site_copy' ? 'Teks Website' : tab === 'site_settings' ? 'Informasi Website' : editing?.['id'] ? 'Edit Data' : 'Tambah Data'}</h2>
      {fields[tab].map((field, index) => {
       const source: Record<string, unknown> = tab === 'site_copy' ? data.settings.copy : tab === 'site_settings' ? data.settings : editing ?? {};
       const value = source[field.key];
       const defaultValue = Array.isArray(value) ? value.join('\n') : String(value ?? (field.type === 'number' ? 0 : ''));
       const required = !['image_url', 'detail'].includes(field.key);
       return <Fragment key={field.key}>
        {field.section && field.section !== fields[tab][index - 1]?.section && <h3 className="admin-form-section">{field.section}</h3>}
         <label>{field.label}{field.type === 'textarea' ? <textarea className="field" name={field.key} defaultValue={defaultValue} required={required} /> : field.type === 'select' ? <select className="field" name={field.key} defaultValue={defaultValue}>{field.options?.map(option => <option key={option}>{option}</option>)}</select> : <input className="field" name={field.key} type={field.type ?? 'text'} defaultValue={defaultValue} required={required} min={['price', 'discount_percent'].includes(field.key) ? 0 : undefined} max={field.key === 'discount_percent' ? 100 : undefined} step={field.type === 'number' ? 1 : undefined} />}</label>
       </Fragment>;
      })}
      {tab === 'services' && <ItemsEditor initial={Array.isArray(editing?.['items']) ? editing['items'] as ServiceItem[] : []} />}
      <Button disabled={busy} type="submit"><Save />{busy ? 'Menyimpan…' : 'Simpan Perubahan'}</Button>
     </form>}
    </div>
   </>}
  </main>
 </>;
}


type Row = { name: string; description: string; price_min: string; price_max: string };
function ItemsEditor({ initial }: { initial: ServiceItem[] }) {
 const [rows, setRows] = useState<Row[]>(initial.map(i => ({ name: i.name, description: i.description, price_min: i.price_min === null ? '' : String(i.price_min), price_max: i.price_max === null ? '' : String(i.price_max) })));
 const update = (index: number, key: keyof Row, value: string) => setRows(rows.map((row, i) => i === index ? { ...row, [key]: value } : row));
 const serialized = JSON.stringify(rows.filter(r => r.name.trim()).map(r => ({ name: r.name.trim(), description: r.description.trim(), price_min: r.price_min === '' ? null : Number(r.price_min), price_max: r.price_max === '' ? null : Number(r.price_max) })));
 return <div className="items-editor">
  <h3 className="admin-form-section">Daftar layanan rinci & rentang harga</h3>
  <p className="text-muted-foreground text-xs">Kosongkan kedua harga agar tampil "Hubungi Kami".</p>
  <input type="hidden" name="items" value={serialized} />
  {rows.map((row, index) => <div className="items-editor-row" key={index}>
   <label className="wide">Nama layanan rinci<input className="field" value={row.name} onChange={e => update(index, 'name', e.target.value)} /></label>
   <label className="wide">Deskripsi singkat (opsional)<input className="field" value={row.description} onChange={e => update(index, 'description', e.target.value)} /></label>
   <label>Harga mulai (Rp)<input className="field" type="number" min={0} step={1} value={row.price_min} onChange={e => update(index, 'price_min', e.target.value)} /></label>
   <label>Harga sampai (Rp)<input className="field" type="number" min={0} step={1} value={row.price_max} onChange={e => update(index, 'price_max', e.target.value)} /></label>
   <Button type="button" variant="ghost" size="sm" className="wide" onClick={() => setRows(rows.filter((_, i) => i !== index))}><Trash2 />Hapus baris</Button>
  </div>)}
  <Button type="button" variant="outline" onClick={() => setRows([...rows, { name: '', description: '', price_min: '', price_max: '' }])}><Plus />Tambah layanan rinci</Button>
 </div>;
}
