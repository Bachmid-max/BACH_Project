import { createFileRoute } from '@tanstack/react-router';
import { useSuspenseQuery } from '@tanstack/react-query';
import { ShieldCheck, FolderOpen, MessageCircle, MapPin } from 'lucide-react';
import { Site, PageHeading, ServiceCard, ContactBand } from '@/components/bach/site';
import { contentOptions } from '@/lib/content.functions';
import { pageHead } from '@/lib/business';
export const Route=createFileRoute('/tentang')({head:()=>pageHead('Tentang Kami','Partner untuk kebutuhan teknologi dan digital Anda.'),loader:({context})=>context.queryClient.ensureQueryData(contentOptions),component:Page});
function Page(){const {data}=useSuspenseQuery(contentOptions);return <Site><PageHeading eyebrow="BACH MULTI SERVICES" title="Tentang Kami" description="Partner untuk kebutuhan teknologi dan digital Anda."/><section className="container page-section"><span className="eyebrow">BACH MULTI SERVICES</span><h2 className="text-3xl mb-6">{data.settings.tagline}</h2><p className="about-copy">{data.settings.about}</p><div className="benefit-grid"><div><ShieldCheck/><h3>Profesional</h3><p>Penanganan yang teliti untuk setiap kebutuhan.</p></div><div><MessageCircle/><h3>Terbuka</h3><p>Komunikasi langsung, jelas, dan mudah.</p></div><div><MapPin/><h3>Dekat dengan Anda</h3><p>{data.settings.address}</p></div></div></section><ContactBand/></Site>}
