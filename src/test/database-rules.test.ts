import { readFileSync } from 'node:fs';
import { describe,expect,it } from 'vitest';
const schema=readFileSync('drizzle/migrations/0000_bach_business.sql','utf8');
const owner=readFileSync('drizzle/migrations/0001_owner_admin_access.sql','utf8');
const editableCopy=readFileSync('drizzle/migrations/0003_editable_website_copy.sql','utf8');
describe('Database business rules',()=>{
 for(const name of ['Service Laptop','Service HP','Excel Tingkat Lanjut','Joki Skripsi','Layanan Web']){
  it(`${name} starts at zero in the persisted seed`,()=>{
   const row=schema.split('\n').find(line=>line.startsWith(`('${name}'`));
   expect(row).toBeDefined();expect(row).toMatch(/,0,'(?:laptop|phone|excel|academic|web)',[1-5]/);
  });
 }
 it('grants owner access only after the specified email is confirmed',()=>{
  expect(owner).toContain("lower(NEW.email)='iqbalbachmid6@gmail.com' AND NEW.email_confirmed_at IS NOT NULL");
 });
 it('requires the admin role for service writes',()=>{
  expect(schema).toContain("CREATE POLICY admin_write ON public.services FOR ALL TO authenticated USING(public.has_role(auth.uid(),'admin')) WITH CHECK(public.has_role(auth.uid(),'admin'))");
 });
 it('persists editable opening and page copy in the existing admin-protected settings',()=>{
  expect(editableCopy).toContain('ALTER TABLE public.site_settings ADD COLUMN copy jsonb NOT NULL DEFAULT');
  expect(editableCopy).toContain("'hero_title', 'BACH Multi Services'");
  expect(editableCopy).toContain("'contact_page_description', 'Punya pertanyaan atau kebutuhan khusus? Kami siap mendengarkan.'");
 });
});
