import { z } from 'zod';
export const rupiah = (price: number) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(price);
export function whatsappLink(phone: string, service = 'layanan BACH Multi Services', message = '') {
 const digits = phone.replace(/\D/g, '').replace(/^0/, '62');
 return `https://wa.me/${digits}?text=${encodeURIComponent(`Halo BACH Multi Services, saya ingin konsultasi tentang ${service}.${message ? `\n${message}` : ''}`)}`;
}
export const priceSchema = z.coerce.number().int().min(0).max(Number.MAX_SAFE_INTEGER);
const shortCopy = z.string().trim().min(1).max(200);
const longCopy = z.string().trim().min(1).max(5000);
export const siteCopySchema = z.object({
 hero_badge: shortCopy,
 hero_title: shortCopy,
 hero_title_middle: shortCopy,
 hero_title_highlight: shortCopy,
 hero_description: longCopy,
 hero_primary_button: shortCopy,
 hero_secondary_button: shortCopy,
 hero_trust_1: shortCopy,
 hero_trust_2: shortCopy,
 hero_trust_3: shortCopy,
 services_eyebrow: shortCopy,
 services_title: shortCopy,
 services_description: longCopy,
 services_link_label: shortCopy,
 benefits_eyebrow: shortCopy,
 benefits_title: shortCopy,
 benefits_title_second: shortCopy,
 benefit_1_title: shortCopy,
 benefit_1_description: longCopy,
 benefit_2_title: shortCopy,
 benefit_2_description: longCopy,
 benefit_3_title: shortCopy,
 benefit_3_description: longCopy,
 testimonials_eyebrow: shortCopy,
 testimonials_title: shortCopy,
 contact_eyebrow: shortCopy,
 contact_title: shortCopy,
 contact_description: longCopy,
 contact_button: shortCopy,
 footer_description: longCopy,
 service_price_label: shortCopy,
 service_consultation_button: shortCopy,
 services_page_title: shortCopy,
 services_page_description: longCopy,
 pricing_page_title: shortCopy,
 pricing_page_description: longCopy,
 pricing_note: longCopy,
 portfolio_page_title: shortCopy,
 portfolio_page_description: longCopy,
 portfolio_empty_title: shortCopy,
 portfolio_empty_description: longCopy,
 about_page_title: shortCopy,
 about_page_description: longCopy,
 about_professional_title: shortCopy,
 about_professional_description: longCopy,
 about_open_title: shortCopy,
 about_open_description: longCopy,
 contact_page_title: shortCopy,
 contact_page_description: longCopy,
});
export type SiteCopy = z.infer<typeof siteCopySchema>;
export const pageHead = (title: string, description: string) => ({ meta: [{title: `${title} | BACH Multi Services`}, {name:'description',content:description},{property:'og:title',content:`${title} | BACH Multi Services`},{property:'og:description',content:description},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}] });
