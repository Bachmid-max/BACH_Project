import { createFileRoute } from '@tanstack/react-router';
import { useSuspenseQuery } from '@tanstack/react-query';
import { FolderOpen } from 'lucide-react';
import { Site, PageHeading, ContactBand } from '@/components/bach/site';
import { contentOptions } from '@/lib/content.functions';
import { pageHead } from '@/lib/business';

export const Route = createFileRoute('/portofolio')({
 staticData: { sitemap: true },
 head: () => pageHead('Portofolio', 'Pekerjaan dan solusi yang kami hadirkan.'),
 loader: ({ context }) => context.queryClient.ensureQueryData(contentOptions),
 component: Page,
});

function Page() {
 const { data } = useSuspenseQuery(contentOptions);
 const copy = data.settings.copy;
 return <Site><PageHeading eyebrow="BACH MULTI SERVICES" title={copy.portfolio_page_title} description={copy.portfolio_page_description} /><section className="container page-section">{data.portfolio.length ? <div className="portfolio-grid">{data.portfolio.map(item => <article className="portfolio-item" key={item.id}>{item.image_url && <img src={item.image_url} alt={item.title} loading="lazy" width={600} height={375} />}<div><span className="eyebrow">{item.category}</span><h3>{item.title}</h3><p>{item.description}</p></div></article>)}</div> : <div className="empty-state"><FolderOpen size={35} /><h3>{copy.portfolio_empty_title}</h3><p>{copy.portfolio_empty_description}</p></div>}</section><ContactBand /></Site>;
}
