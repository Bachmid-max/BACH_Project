import { createFileRoute } from '@tanstack/react-router';
import { useSuspenseQuery } from '@tanstack/react-query';
import { Site, PageHeading, ServiceCard, ContactBand } from '@/components/bach/site';
import { contentOptions } from '@/lib/content.functions';
import { pageHead } from '@/lib/business';

export const Route = createFileRoute('/layanan')({
 staticData: { sitemap: true },
 head: () => pageHead('Layanan', 'Layanan teknologi dan digital yang sesuai kebutuhan Anda.'),
 loader: ({ context }) => context.queryClient.ensureQueryData(contentOptions),
 component: Page,
});

function Page() {
 const { data } = useSuspenseQuery(contentOptions);
 return <Site><PageHeading eyebrow="BACH MULTI SERVICES" title={data.settings.copy.services_page_title} description={data.settings.copy.services_page_description} /><section className="container page-section"><div className="service-grid full-services">{data.services.map(service => <ServiceCard key={service.id} service={service} full />)}</div></section><ContactBand /></Site>;
}
