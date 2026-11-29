import { createFileRoute } from '@tanstack/react-router';
import { useSuspenseQuery } from '@tanstack/react-query';
import { ShieldCheck, FolderOpen, MessageCircle, MapPin } from 'lucide-react';
import { Site, PageHeading, ServiceCard, ContactBand } from '@/components/bach/site';
import { contentOptions } from '@/lib/content.functions';
import { pageHead } from '@/lib/business';
export const Route=createFileRoute('/layanan')({head:()=>pageHead('Layanan','Layanan teknologi dan digital yang sesuai kebutuhan Anda.'),loader:({context})=>context.queryClient.ensureQueryData(contentOptions),component:Page});
function Page(){const {data}=useSuspenseQuery(contentOptions);return <Site><PageHeading eyebrow="BACH MULTI SERVICES" title="Layanan" description="Layanan teknologi dan digital yang sesuai kebutuhan Anda."/><section className="container page-section"><div className="service-grid full-services">{data.services.map(s=><ServiceCard key={s.id} service={s} full/>)}</div></section><ContactBand/></Site>}
