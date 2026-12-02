import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import { priceSchema, discountSchema, siteCopySchema, serviceItemsSchema, slugSchema } from '@/lib/business';
import { isOwnerAccount } from '@/lib/owner-access';
const input=z.object({table:z.enum(['services','portfolio','testimonials','site_settings','site_copy']),action:z.enum(['save','delete']),id:z.string().optional(),values:z.record(z.string(),z.unknown()).default({})});
const text=z.string().trim().min(1).max(5000);const short=z.string().trim().min(1).max(200);
export const saveAdminContent=createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).inputValidator(input).handler(async({data,context})=>{
 const {data:account,error:accountError}=await context.supabase.auth.getUser();if(accountError||!isOwnerAccount(account.user)) throw new Error('Anda tidak memiliki hak admin.');
 const {data:allowed,error:roleError}=await context.supabase.rpc('has_role',{_user_id:context.userId,_role:'admin'});if(roleError||!allowed) throw new Error('Anda tidak memiliki hak admin.');
 const db=context.supabase;let result;
 if(data.action==='delete'){if(data.table==='site_settings'||data.table==='site_copy')throw new Error('Informasi website tidak dapat dihapus.');const id=z.string().uuid().parse(data.id);result=await db.from(data.table).delete().eq('id',id);}
  else if(data.table==='services'){const values=z.object({name:short,description:text,price:priceSchema,discount_percent:discountSchema,tasks:z.array(short),icon:z.enum(['laptop','phone','excel','academic','web']),position:z.coerce.number().int(),slug:slugSchema,items:serviceItemsSchema}).parse(data.values);result=await db.from('services').upsert({...values,...(data.id?{id:z.string().uuid().parse(data.id)}:{})});}
 else if(data.table==='portfolio'){const values=z.object({title:short,description:text,category:short,image_url:z.union([z.literal(''),z.url().refine(v=>v.startsWith('https://'),'Gunakan URL https')]),position:z.coerce.number().int()}).parse(data.values);result=await db.from('portfolio').upsert({...values,...(data.id?{id:z.string().uuid().parse(data.id)}:{})});}
 else if(data.table==='testimonials'){const values=z.object({name:short,detail:z.string().max(200),quote:text,position:z.coerce.number().int()}).parse(data.values);result=await db.from('testimonials').upsert({...values,...(data.id?{id:z.string().uuid().parse(data.id)}:{})});}
 else if(data.table==='site_settings'){const values=z.object({business_name:short,whatsapp:z.string().regex(/^(0|62)\d{8,13}$/,'Nomor WhatsApp tidak valid'),address:text,tagline:short,about:text}).parse(data.values);result=await db.from('site_settings').update(values).eq('id',1);}
 else{const values=siteCopySchema.parse(data.values);result=await db.from('site_settings').update({copy:values}).eq('id',1);}
 if(result.error)throw new Error('Perubahan gagal disimpan. Silakan coba kembali.');return {success:true};
});
