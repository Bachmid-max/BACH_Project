import { createFileRoute, Link, notFound, type ErrorComponentProps } from '@tanstack/react-router';
import { useSuspenseQuery } from '@tanstack/react-query';
import { ArrowLeft, MessageCircle, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Site, PageHeading, ContactBand, serviceIcons } from '@/components/bach/site';
import { contentOptions } from '@/lib/content.functions';
import { pageHead, priceRange, discountedRange, whatsappLink } from '@/lib/business';

export const Route = createFileRoute('/layanan_/$slug')({
 staticData: { sitemap: true },
 loader: async ({ context, params }) => {
  const data = await context.queryClient.ensureQueryData(contentOptions);
  const service = data.services.find(s => s.slug === params.slug);
  if (!service) throw notFound();
  return { name: service.name, description: service.description };
 },
 head: ({ loaderData }) => loaderData ? pageHead(loaderData.name, loaderData.description) : { meta: [{ title: 'Layanan | BACH Multi Services' }, { name: 'robots', content: 'noindex' }] },
 component: Page,
 notFoundComponent: () => <div className="container empty-state"><h3>Layanan tidak ditemukan</h3><Link to="/layanan">Kembali ke semua layanan</Link></div>,
 errorComponent: ({ error }: ErrorComponentProps) => <div className="container empty-state"><h3>Terjadi kesalahan</h3><p>{error instanceof Error ? error.message : 'Silakan coba kembali.'}</p></div>,
});

function Page() {
 const { slug } = Route.useParams();
 const { data } = useSuspenseQuery(contentOptions);
 const service = data.services.find(s => s.slug === slug);
 if (!service) return null;
 const Icon = serviceIcons[service.icon as keyof typeof serviceIcons] ?? serviceIcons.laptop;
 return <Site>
  <div className="container"><Link to="/layanan" className="detail-back"><ArrowLeft size={15} />Kembali ke semua layanan</Link></div>
  <PageHeading eyebrow="RINCIAN LAYANAN" title={service.name} description={service.description} />
  <section className="container page-section">
   {service.items.length === 0 ? <div className="empty-state"><Icon size={40} /><h3>Rincian segera hadir</h3><p>Ceritakan kebutuhan Anda, kami bantu carikan solusinya.</p></div> :
   <div className="detail-list">{service.items.map(item => { const price = priceRange(item); return <article className="detail-item" key={item.name}>
    <div><h3>{item.name}</h3>{item.description && <p>{item.description}</p>}</div>
    <Check size={18} className="text-primary" />
    <div className="detail-foot"><div className="min-w-0">{service.discount_percent > 0 && (item.price_min !== null && item.price_min > 0 || item.price_max !== null && item.price_max > 0) && <div className="flex flex-wrap items-center gap-2 mb-2"><del className="text-muted-foreground text-xs">{price}</del><span className="text-primary text-xs font-semibold">Diskon {service.discount_percent}%</span></div>}<span className={`detail-price${price === 'Hubungi Kami' ? ' muted' : ''}`}>{discountedRange(item, service.discount_percent)}</span></div><Button asChild size="sm"><a href={whatsappLink(data.settings.whatsapp, `${service.name} – ${item.name}`)} target="_blank" rel="noopener noreferrer"><MessageCircle />Tanya / Pesan</a></Button></div>
   </article>; })}</div>}
   <p className="detail-quip">“Kami tidak pernah meragukan pelanggan, meski permintaannya aneh-aneh.” Kebutuhan Anda tidak ada di daftar? Tanyakan saja lewat WhatsApp.</p>
  </section>
  <ContactBand />
 </Site>;
}
