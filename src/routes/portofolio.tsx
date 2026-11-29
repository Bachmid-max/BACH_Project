import { createFileRoute } from '@tanstack/react-router';
import { useSuspenseQuery } from '@tanstack/react-query';
import { ShieldCheck, FolderOpen, MessageCircle, MapPin } from 'lucide-react';
import { Site, PageHeading, ServiceCard, ContactBand } from '@/components/bach/site';
import { contentOptions } from '@/lib/content.functions';
import { pageHead } from '@/lib/business';
export const Route=createFileRoute('/portofolio')({head:()=>pageHead('Portofolio','Pekerjaan dan solusi yang kami hadirkan.'),loader:({context})=>context.queryClient.ensureQueryData(contentOptions),component:Page});
function Page(){const {data}=useSuspenseQuery(contentOptions);return <Site><PageHeading eyebrow="BACH MULTI SERVICES" title="Portofolio" description="Pekerjaan dan solusi yang kami hadirkan."/><section className="container page-section">{data.portfolio.length ? <div className="portfolio-grid">{data.portfolio.map(p=><article className="portfolio-item" key={p.id}>{p.image_url&&<img src={p.image_url} alt={p.title} loading="lazy" width={600} height={375}/>}<div><span className="eyebrow">{p.category}</span><h3>{p.title}</h3><p>{p.description}</p></div></article>)}</div>:<div className="empty-state"><FolderOpen size={35}/><h3>Portofolio sedang disiapkan</h3><p>Konsultasikan proyek Anda untuk mengetahui solusi yang kami tawarkan.</p></div>}</section><ContactBand/></Site>}
