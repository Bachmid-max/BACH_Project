import { createFileRoute } from '@tanstack/react-router';
import { useSuspenseQuery } from '@tanstack/react-query';
import { ShieldCheck } from 'lucide-react';
import { Site, PageHeading, ServiceCard, ContactBand } from '@/components/bach/site';
import { contentOptions } from '@/lib/content.functions';
import { pageHead } from '@/lib/business';

export const Route = createFileRoute('/harga')({
 staticData: { sitemap: true },
 head: () => pageHead('Harga', 'Biaya yang transparan, solusi yang tepat.'),
 loader: ({ context }) => context.queryClient.ensureQueryData(contentOptions),
 component: Page,
});

function Page() {
 const { data } = useSuspenseQuery(contentOptions);
 return <Site><PageHeading eyebrow="BACH MULTI SERVICES" title={data.settings.copy.pricing_page_title} description={data.settings.copy.pricing_page_description} /><section className="container page-section"><div className="service-grid full-services">{data.services.map(service => <ServiceCard key={service.id} service={service} full />)}</div><p className="price-note"><ShieldCheck size={20} />{data.settings.copy.pricing_note}</p></section><ContactBand /></Site>;
}
