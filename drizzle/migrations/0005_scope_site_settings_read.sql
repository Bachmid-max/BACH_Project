DROP POLICY IF EXISTS public_read ON public.site_settings;
CREATE POLICY public_read ON public.site_settings FOR SELECT TO anon, authenticated USING (id = 1);