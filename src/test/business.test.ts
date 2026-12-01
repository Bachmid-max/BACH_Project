import { describe,it,expect } from 'vitest';
import { whatsappLink,priceSchema,rupiah,siteCopySchema } from '@/lib/business';
describe('Business rules',()=>{
 it('accepts the initial price Rp0',()=>{expect(priceSchema.parse(0)).toBe(0);expect(rupiah(0).replace(/\s/g,'')).toBe('Rp0');});
 it('accepts updated admin prices',()=>{expect(priceSchema.parse('250000')).toBe(250000);});
 it('rejects negative prices',()=>{expect(priceSchema.safeParse(-1).success).toBe(false);});
 it('sends consultations to the specified business WhatsApp',()=>{const url=new URL(whatsappLink('082399689611','Service Laptop'));expect(url.pathname).toBe('/6282399689611');expect(url.searchParams.get('text')).toContain('Service Laptop');});
 it('accepts a custom opening headline from the admin',()=>{expect(siteCopySchema.shape.hero_title.parse('Solusi Digital Andalan')).toBe('Solusi Digital Andalan');});
 it('rejects an empty opening headline',()=>{expect(siteCopySchema.shape.hero_title.safeParse('   ').success).toBe(false);});
});

import { priceRange as pr, serviceItemSchema as sis } from '@/lib/business';
describe('rentang harga layanan rinci', () => {
 it('tanpa harga tampil Hubungi Kami', () => expect(pr({ price_min: null, price_max: null })).toBe('Hubungi Kami'));
 it('rentang lengkap', () => expect(pr({ price_min: 150000, price_max: 300000 }).replace(/\s/g, ' ')).toBe('Mulai dari Rp 150.000 – Rp 300.000'));
 it('menolak harga sampai lebih kecil', () => expect(sis.safeParse({ name: 'LCD', price_min: 200, price_max: 100 }).success).toBe(false));
});
