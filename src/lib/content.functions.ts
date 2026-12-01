import { createServerFn } from '@tanstack/react-start';
import { createClient } from '@supabase/supabase-js';
import { queryOptions } from '@tanstack/react-query';
import type { Database } from '@/integrations/supabase/types';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import { siteCopySchema, serviceItemsSchema } from '@/lib/business';
export const getContent = createServerFn({method:'GET'}).handler(async () => {
 const { configureBackendEnvironment } = await import('./backend-environment.server');
 const { url, key } = configureBackendEnvironment();
 const db=createClient<Database>(url,key,{auth:{persistSession:false,autoRefreshToken:false},global:{fetch:(input,init)=>{const headers=new Headers(init?.headers); if(key.startsWith('sb_') && headers.get('Authorization')===`Bearer ${key}`) headers.delete('Authorization'); headers.set('apikey',key); return fetch(input,{...init,headers});}}});
 const [services,settings,portfolio,testimonials]=await Promise.all([db.from('services').select('*').order('position'),db.from('site_settings').select('*').single(),db.from('portfolio').select('*').order('position'),db.from('testimonials').select('*').order('position')]);
 for(const result of [services,settings,portfolio,testimonials]) if(result.error) throw new Error('Konten gagal dimuat. Silakan coba kembali.');
 if(!settings.data) throw new Error('Informasi website belum tersedia.');
 const parsedSettings={...settings.data,copy:siteCopySchema.parse(settings.data.copy)};
 const parsedServices=(services.data??[]).map(service=>({...service,items:serviceItemsSchema.catch([]).parse(service.items)}));
 return {services:parsedServices,settings:parsedSettings,portfolio:portfolio.data??[],testimonials:testimonials.data??[]};
});
export const contentOptions = queryOptions({queryKey:['content'],queryFn:()=>getContent(),staleTime:0,refetchInterval:15000});
export const adminAccess = createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).handler(async({context})=>{const {data,error}=await context.supabase.rpc('has_role',{_user_id:context.userId,_role:'admin'}); if(error) throw new Error('Akses tidak dapat diperiksa.'); return Boolean(data);});
