import { readFileSync } from 'node:fs';
import { describe,expect,it } from 'vitest';
const schema=readFileSync('drizzle/migrations/0000_bach_business.sql','utf8');
const owner=readFileSync('drizzle/migrations/0001_owner_admin_access.sql','utf8');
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
});
