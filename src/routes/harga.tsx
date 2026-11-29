import { createFileRoute } from '@tanstack/react-router';
import { useSuspenseQuery } from '@tanstack/react-query';
import { ShieldCheck, FolderOpen, MessageCircle, MapPin } from 'lucide-react';
import { Site, PageHeading, ServiceCard, ContactBand } from '@/components/bach/site';
import { contentOptions } from '@/lib/content.functions';
import { pageHead } from '@/lib/business';
export const Route=createFileRoute('/harga')({head:()=>pageHead('Harga','Biaya yang transparan, solusi yang tepat.'),loader:({context})=>context.queryClient.ensureQueryData(contentOptions),component:Page});
function Page(){const {data}=useSuspenseQuery(contentOptions);return <Site><PageHeading eyebrow="BACH MULTI SERVICES" title="Harga" description="Biaya yang transparan, solusi yang tepat."/><section className="container page-section"><div className="service-grid full-services">{data.services.map(s=><ServiceCard key={s.id} service={s} full/>)}</div><p className="price-note"><ShieldCheck size={20}/>Harga awal ditampilkan sesuai informasi terbaru. Biaya akhir disepakati setelah konsultasi dan pemeriksaan kebutuhan.</p></section><ContactBand/></Site>}
