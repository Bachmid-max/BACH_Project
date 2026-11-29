import { z } from 'zod';
export const rupiah = (price: number) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(price);
export function whatsappLink(phone: string, service = 'layanan BACH Multi Services', message = '') {
 const digits = phone.replace(/\D/g, '').replace(/^0/, '62');
 return `https://wa.me/${digits}?text=${encodeURIComponent(`Halo BACH Multi Services, saya ingin konsultasi tentang ${service}.${message ? `\n${message}` : ''}`)}`;
}
export const priceSchema = z.coerce.number().int().min(0).max(Number.MAX_SAFE_INTEGER);
export const pageHead = (title: string, description: string) => ({ meta: [{title: `${title} | BACH Multi Services`}, {name:'description',content:description},{property:'og:title',content:`${title} | BACH Multi Services`},{property:'og:description',content:description},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}] });
