import { Link } from '@tanstack/react-router';
import { useSuspenseQuery } from '@tanstack/react-query';
import { useState, type ReactNode } from 'react';
import { ArrowUpRight, Menu, X, MessageCircle, MapPin, Laptop, Smartphone, ChartNoAxesCombined, GraduationCap, CodeXml, ArrowRight, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { contentOptions } from '@/lib/content.functions';
import { rupiah, discountedPrice, whatsappLink } from '@/lib/business';
import type { ServiceItem } from '@/lib/business';
import type { Database } from '@/integrations/supabase/types';
import logoSrc from '@/assets/bach_logo.png';
const logo={url:logoSrc};

export const navItems = [
 { label: 'Beranda', to: '/' },
 { label: 'Layanan', to: '/layanan' },
 { label: 'Harga', to: '/harga' },
 { label: 'Portofolio', to: '/portofolio' },
 { label: 'Tentang Kami', to: '/tentang' },
 { label: 'Kontak', to: '/kontak' },
] as const;

export function Brand() {
 return <span className="brand brand-logo"><img src={logo.url} alt="BACH Multi Services" width={520} height={182} /></span>;
}

export function Site({ children }: { children: ReactNode }) {
 const { data } = useSuspenseQuery(contentOptions);
 const [open, setOpen] = useState(false);
 return <>
  <header className="site-header">
   <div className="container header-inner">
    <Link to="/" aria-label="BACH Multi Services Beranda"><Brand /></Link>
     <nav className="desktop-nav" aria-label="Navigasi utama">{navItems.map(item => <Link key={item.to} to={item.to} activeProps={{ className: 'active' }} activeOptions={{ exact: true }}>{item.label}</Link>)}</nav>
    <Button asChild className="header-contact"><a href={whatsappLink(data.settings.whatsapp)} target="_blank" rel="noopener noreferrer"><MessageCircle />Hubungi Kami<ArrowUpRight /></a></Button>
     <Button variant="ghost" size="icon" className="mobile-menu" aria-label={open ? 'Tutup menu' : 'Buka menu'} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</Button>
   </div>
    {open && <nav className="mobile-nav" id="mobile-navigation" aria-label="Navigasi utama HP">{navItems.map(item => <Link key={item.to} to={item.to} onClick={() => setOpen(false)}>{item.label}</Link>)}</nav>}
  </header>
  <main>{children}</main>
  <footer>
   <div className="container footer-grid">
    <div><Brand /><p className="whitespace-pre-line">{data.settings.copy.footer_description}</p></div>
    <div><h4>Jelajahi</h4>{navItems.slice(1).map(item => <Link key={item.to} to={item.to}>{item.label}</Link>)}</div>
    <div><h4>Mari terhubung</h4><a href={whatsappLink(data.settings.whatsapp)} target="_blank" rel="noopener noreferrer"><MessageCircle size={17} />{data.settings.whatsapp}</a><p><MapPin size={18} />{data.settings.address}</p></div>
   </div>
   <div className="container footer-bottom"><span>© {new Date().getFullYear()} {data.settings.business_name}. Semua hak dilindungi.</span><Link to="/auth">Admin <ArrowUpRight size={13} /></Link></div>
  </footer>
  <Button asChild className="floating-wa" size="icon"><a href={whatsappLink(data.settings.whatsapp)} target="_blank" rel="noopener noreferrer" aria-label="Konsultasi WhatsApp"><MessageCircle /></a></Button>
 </>;
}

export const serviceIcons = { laptop: Laptop, phone: Smartphone, excel: ChartNoAxesCombined, academic: GraduationCap, web: CodeXml };
type Service = Omit<Database['public']['Tables']['services']['Row'], 'items'> & { items: ServiceItem[] };

export function ServiceCard({ service, full = false }: { service: Service; full?: boolean }) {
 const { data } = useSuspenseQuery(contentOptions);
 const Icon = serviceIcons[service.icon as keyof typeof serviceIcons] ?? Laptop;
 return <article className={`service-card service-${service.icon}`}>
  <div className="service-card-top"><span className="service-icon"><Icon /></span><Link to="/layanan/$slug" params={{ slug: service.slug }} aria-label={`Rincian ${service.name}`} className="service-card-arrow"><ArrowUpRight size={18} className="text-muted-foreground" /></Link></div>
  <h3><Link to="/layanan/$slug" params={{ slug: service.slug }} className="service-card-link">{service.name}</Link></h3>
  <p>{service.description}</p>
  {full && <ul>{service.tasks.map(task => <li key={task}><Check size={15} />{task}</li>)}</ul>}
  <div className="service-price"><span>{data.settings.copy.service_price_label}</span>{service.discount_percent > 0 && service.price > 0 && <div className="flex flex-wrap items-center gap-2"><del className="text-muted-foreground text-xs">{rupiah(service.price)}</del><span className="text-primary text-xs font-semibold">Diskon {service.discount_percent}%</span></div>}<strong>{rupiah(discountedPrice(service.price, service.discount_percent))}</strong></div>
  <Button asChild variant="ghost" className="w-full service-detail-btn"><Link to="/layanan/$slug" params={{ slug: service.slug }}>Lihat rincian & harga<ArrowRight /></Link></Button>
  <Button asChild variant="outline" className="w-full"><a href={whatsappLink(data.settings.whatsapp, service.name)} target="_blank" rel="noopener noreferrer">{data.settings.copy.service_consultation_button}<ArrowRight /></a></Button>
 </article>;
}

export function PageHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
 return <div className="page-heading container"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{description}</p></div>;
}

export function ContactBand() {
 const { data } = useSuspenseQuery(contentOptions);
 return <section className="contact-band"><div className="container"><div><span className="eyebrow">{data.settings.copy.contact_eyebrow}</span><h2>{data.settings.copy.contact_title}</h2><p>{data.settings.copy.contact_description}</p></div><Button asChild size="lg"><a href={whatsappLink(data.settings.whatsapp)} target="_blank" rel="noopener noreferrer"><MessageCircle />{data.settings.copy.contact_button}<ArrowUpRight /></a></Button></div></section>;
}
