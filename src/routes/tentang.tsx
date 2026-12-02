import { createFileRoute } from '@tanstack/react-router';
import { useSuspenseQuery } from '@tanstack/react-query';
import { ShieldCheck, MessageCircle, MapPin } from 'lucide-react';
import { Site, PageHeading, ContactBand } from '@/components/bach/site';
import { contentOptions } from '@/lib/content.functions';
import { pageHead } from '@/lib/business';

export const Route = createFileRoute('/tentang')({
 staticData: { sitemap: true },
 head: () => pageHead('Tentang Kami', 'Partner untuk kebutuhan teknologi dan digital Anda.'),
 loader: ({ context }) => context.queryClient.ensureQueryData(contentOptions),
 component: Page,
});

function Page() {
 const { data } = useSuspenseQuery(contentOptions);
 const copy = data.settings.copy;
 return <Site><PageHeading eyebrow="BACH MULTI SERVICES" title={copy.about_page_title} description={copy.about_page_description} /><section className="container page-section"><span className="eyebrow">BACH MULTI SERVICES</span><h2 className="text-3xl mb-6">{data.settings.tagline}</h2><p className="about-copy">{data.settings.about}</p><div className="benefit-grid"><div><ShieldCheck /><h3>{copy.about_professional_title}</h3><p>{copy.about_professional_description}</p></div><div><MessageCircle /><h3>{copy.about_open_title}</h3><p>{copy.about_open_description}</p></div><div><MapPin /><h3>Dekat dengan Anda</h3><p>{data.settings.address}</p></div></div></section><ContactBand /></Site>;
}
