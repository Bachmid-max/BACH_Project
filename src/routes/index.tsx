import { createFileRoute, Link } from '@tanstack/react-router';
import { useSuspenseQuery } from '@tanstack/react-query';
import { ArrowRight, ArrowUpRight, MessageCircle, ShieldCheck, CheckCircle2, Zap, Handshake, Headphones } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Site, ServiceCard, serviceIcons, ContactBand } from '@/components/bach/site';
import { contentOptions } from '@/lib/content.functions';
import { pageHead, whatsappLink } from '@/lib/business';
import heroImage from '@/assets/tech-workspace.jpg';

export const Route = createFileRoute('/')({
 staticData: { sitemap: true },
 head: () => pageHead('Beranda', 'Jasa laptop, HP, Excel, pendampingan skripsi, dan website di Kahena. Konsultasikan kebutuhan Anda bersama BACH Multi Services.'),
 loader: ({ context }) => context.queryClient.ensureQueryData(contentOptions),
 component: Home,
});

function Home() {
 const { data } = useSuspenseQuery(contentOptions);
 const copy = data.settings.copy;
 return <Site>
  <section className="hero">
   <img className="hero-image" src={heroImage} width={1536} height={1024} alt="Laptop, smartphone, dan peralatan servis teknologi" fetchPriority="high" />
   <div className="container hero-content">
    <div className="hero-badge"><span className="status-dot" />{copy.hero_badge}</div>
    <h1>{copy.hero_title}<span>.</span><br />{copy.hero_title_middle}<br /><span>{copy.hero_title_highlight}</span></h1>
    <p className="whitespace-pre-line">{copy.hero_description}</p>
    <div className="hero-actions">
     <Button asChild size="lg"><Link to="/layanan">{copy.hero_primary_button}<ArrowUpRight /></Link></Button>
     <Button asChild variant="outline" size="lg"><a href={whatsappLink(data.settings.whatsapp)} target="_blank" rel="noopener noreferrer"><MessageCircle />{copy.hero_secondary_button}</a></Button>
    </div>
    <div className="hero-trust"><span><ShieldCheck />{copy.hero_trust_1}</span><span><CheckCircle2 />{copy.hero_trust_2}</span><span><Zap />{copy.hero_trust_3}</span></div>
   </div>
   <div className="hero-index">01 <i /> BACH MULTI SERVICES</div>
  </section>
  <div className="expertise-strip"><div className="container">{data.services.map(service => { const Icon = serviceIcons[service.icon as keyof typeof serviceIcons] ?? serviceIcons.laptop; return <span key={service.id}><Icon />{service.name}</span>; })}</div></div>
  <section className="section container">
   <div className="section-header"><div><span className="eyebrow">{copy.services_eyebrow}</span><h2>{copy.services_title}</h2><p>{copy.services_description}</p></div><Link to="/layanan">{copy.services_link_label}<ArrowRight size={15} /></Link></div>
   <div className="service-grid">{data.services.map(service => <ServiceCard key={service.id} service={service} />)}</div>
  </section>
   <section className="section benefits"><div className="container benefits-layout">
    <div className="benefits-heading"><span className="eyebrow">{copy.benefits_eyebrow}</span><h2>{copy.benefits_title}<br />{copy.benefits_title_second}</h2></div>
   <div className="benefit-grid">
    <div><ShieldCheck /><h3>{copy.benefit_1_title}</h3><p>{copy.benefit_1_description}</p></div>
    <div><Handshake /><h3>{copy.benefit_2_title}</h3><p>{copy.benefit_2_description}</p></div>
    <div><Headphones /><h3>{copy.benefit_3_title}</h3><p>{copy.benefit_3_description}</p></div>
   </div>
  </div></section>
  {data.testimonials.length > 0 && <section className="section container"><span className="eyebrow">{copy.testimonials_eyebrow}</span><h2>{copy.testimonials_title}</h2><div className="portfolio-grid">{data.testimonials.map(testimonial => <article className="service-card" key={testimonial.id}><p>“{testimonial.quote}”</p><h3>{testimonial.name}</h3><span className="text-muted-foreground">{testimonial.detail}</span></article>)}</div></section>}
  <ContactBand />
 </Site>;
}
