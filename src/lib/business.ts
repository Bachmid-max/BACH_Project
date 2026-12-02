import { z } from 'zod';
export const rupiah = (price: number) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(price);
export function whatsappLink(phone: string, service = 'layanan BACH Multi Services', message = '') {
 const digits = phone.replace(/\D/g, '').replace(/^0/, '62');
 return `https://wa.me/${digits}?text=${encodeURIComponent(`Halo BACH Multi Services, saya ingin konsultasi tentang ${service}.${message ? `\n${message}` : ''}`)}`;
}
export const priceSchema = z.coerce.number().int().min(0).max(Number.MAX_SAFE_INTEGER);
export const discountSchema = z.coerce.number().int().min(0).max(100).default(0);
export function discountedPrice(price: number, percent: number) {
 return Math.round(price * (100 - discountSchema.parse(percent)) / 100);
}
export function discountedRange(item: Pick<ServiceItem, 'price_min' | 'price_max'>, percent: number) {
 return priceRange({ price_min: item.price_min === null ? null : discountedPrice(item.price_min, percent), price_max: item.price_max === null ? null : discountedPrice(item.price_max, percent) });
}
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
export const serviceItemSchema = z.object({
 name: z.string().trim().min(1).max(200),
 description: z.string().trim().max(500).default(''),
 price_min: priceSchema.nullable().default(null),
 price_max: priceSchema.nullable().default(null),
}).refine(item => item.price_min === null || item.price_max === null || item.price_max >= item.price_min, 'Harga sampai tidak boleh lebih kecil dari harga mulai');
export const serviceItemsSchema = z.array(serviceItemSchema).max(50);
export type ServiceItem = z.infer<typeof serviceItemSchema>;
export const slugSchema = z.string().trim().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'Alamat halaman hanya huruf kecil, angka, dan tanda hubung').max(80);
export function priceRange(item: Pick<ServiceItem, 'price_min' | 'price_max'>) {
 const { price_min: min, price_max: max } = item;
 if (min === null && max === null) return 'Hubungi Kami';
 if (min !== null && max !== null) return min === max ? rupiah(min) : `Mulai dari ${rupiah(min)} – ${rupiah(max)}`;
 return min !== null ? `Mulai dari ${rupiah(min)}` : `Hingga ${rupiah(max as number)}`;
}
