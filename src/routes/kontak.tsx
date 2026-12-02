import { createFileRoute } from '@tanstack/react-router';
import { useSuspenseQuery } from '@tanstack/react-query';
import { MapPin, MessageCircle, ArrowUpRight } from 'lucide-react';
import { Site, PageHeading } from '@/components/bach/site';
import { Button } from '@/components/ui/button';
import { contentOptions } from '@/lib/content.functions';
import { pageHead, whatsappLink } from '@/lib/business';

export const Route = createFileRoute('/kontak')({
 staticData: { sitemap: true },
 head: () => pageHead('Kontak', 'Hubungi BACH Multi Services di Kahena, STAIN, melalui WhatsApp untuk kebutuhan teknologi Anda.'),
 loader: ({ context }) => context.queryClient.ensureQueryData(contentOptions),
 component: Contact,
});

function Contact() {
 const { data } = useSuspenseQuery(contentOptions);
 return <Site><PageHeading eyebrow="MARI TERHUBUNG" title={data.settings.copy.contact_page_title} description={data.settings.copy.contact_page_description} /><section className="container page-section contact-grid"><div className="contact-details"><div><MessageCircle /><h3>WhatsApp</h3><a href={whatsappLink(data.settings.whatsapp)} target="_blank" rel="noopener noreferrer">{data.settings.whatsapp}</a></div><div><MapPin /><h3>Alamat</h3><p>{data.settings.address}</p><Button variant="outline" asChild><a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(data.settings.address)}`} target="_blank" rel="noopener noreferrer">Buka di Google Maps<ArrowUpRight /></a></Button></div></div><form className="form-stack" onSubmit={event => { event.preventDefault(); const form = new FormData(event.currentTarget); const url = whatsappLink(data.settings.whatsapp, String(form.get('service')), `Nama: ${String(form.get('name'))}\n${String(form.get('message'))}`); window.open(url, '_blank', 'noopener,noreferrer'); }}><label>Nama Anda<input className="field" name="name" required placeholder="Nama lengkap" /></label><label>Layanan<select className="field" name="service">{data.services.map(service => <option key={service.id}>{service.name}</option>)}</select></label><label>Pesan<textarea className="field" name="message" required placeholder="Ceritakan kebutuhan Anda" /></label><Button type="submit"><MessageCircle />Kirim melalui WhatsApp<ArrowUpRight /></Button></form></section></Site>;
}
