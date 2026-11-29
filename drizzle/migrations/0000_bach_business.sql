CREATE TYPE public.app_role AS ENUM ('admin');
CREATE TABLE public.user_roles (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL, role public.app_role NOT NULL, UNIQUE(user_id,role));
GRANT SELECT ON public.user_roles TO authenticated; GRANT ALL ON public.user_roles TO service_role;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
CREATE POLICY own_roles ON public.user_roles FOR SELECT TO authenticated USING(user_id=auth.uid());
CREATE FUNCTION public.has_role(_user_id uuid,_role public.app_role) RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path=public AS $$ SELECT EXISTS(SELECT 1 FROM public.user_roles WHERE user_id=_user_id AND role=_role) $$;
REVOKE ALL ON FUNCTION public.has_role(uuid,public.app_role) FROM PUBLIC; GRANT EXECUTE ON FUNCTION public.has_role(uuid,public.app_role) TO anon,authenticated,service_role;
CREATE TABLE public.services (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), name text NOT NULL, description text NOT NULL DEFAULT '', tasks text[] NOT NULL DEFAULT '{}', price bigint NOT NULL DEFAULT 0 CHECK(price>=0), icon text NOT NULL DEFAULT 'laptop', position integer NOT NULL DEFAULT 0);
GRANT SELECT ON public.services TO anon; GRANT SELECT,INSERT,UPDATE,DELETE ON public.services TO authenticated; GRANT ALL ON public.services TO service_role;
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
CREATE POLICY public_read ON public.services FOR SELECT TO anon,authenticated USING(true);
CREATE POLICY admin_write ON public.services FOR ALL TO authenticated USING(public.has_role(auth.uid(),'admin')) WITH CHECK(public.has_role(auth.uid(),'admin'));
CREATE TABLE public.site_settings (id integer PRIMARY KEY DEFAULT 1 CHECK(id=1), business_name text NOT NULL DEFAULT 'BACH Multi Services', whatsapp text NOT NULL, address text NOT NULL, tagline text NOT NULL, about text NOT NULL);
GRANT SELECT ON public.site_settings TO anon; GRANT SELECT,UPDATE ON public.site_settings TO authenticated; GRANT ALL ON public.site_settings TO service_role;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
CREATE POLICY public_read ON public.site_settings FOR SELECT TO anon,authenticated USING(true);
CREATE POLICY admin_update ON public.site_settings FOR UPDATE TO authenticated USING(public.has_role(auth.uid(),'admin')) WITH CHECK(public.has_role(auth.uid(),'admin'));
CREATE TABLE public.portfolio (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), title text NOT NULL, category text NOT NULL DEFAULT '', description text NOT NULL DEFAULT '', image_url text NOT NULL DEFAULT '', position integer NOT NULL DEFAULT 0);
GRANT SELECT ON public.portfolio TO anon; GRANT SELECT,INSERT,UPDATE,DELETE ON public.portfolio TO authenticated; GRANT ALL ON public.portfolio TO service_role;
ALTER TABLE public.portfolio ENABLE ROW LEVEL SECURITY;
CREATE POLICY public_read ON public.portfolio FOR SELECT TO anon,authenticated USING(true);
CREATE POLICY admin_write ON public.portfolio FOR ALL TO authenticated USING(public.has_role(auth.uid(),'admin')) WITH CHECK(public.has_role(auth.uid(),'admin'));
CREATE TABLE public.testimonials (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), name text NOT NULL, detail text NOT NULL DEFAULT '', quote text NOT NULL, position integer NOT NULL DEFAULT 0);
GRANT SELECT ON public.testimonials TO anon; GRANT SELECT,INSERT,UPDATE,DELETE ON public.testimonials TO authenticated; GRANT ALL ON public.testimonials TO service_role;
ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;
CREATE POLICY public_read ON public.testimonials FOR SELECT TO anon,authenticated USING(true);
CREATE POLICY admin_write ON public.testimonials FOR ALL TO authenticated USING(public.has_role(auth.uid(),'admin')) WITH CHECK(public.has_role(auth.uid(),'admin'));
INSERT INTO public.site_settings VALUES(1,'BACH Multi Services','082399689611','Kahena, STAIN, Lorong Masjid Ishak Alhijrah.','Solusi teknologi, satu tempat.','BACH Multi Services hadir untuk membantu kebutuhan teknologi, pengolahan data, akademik, dan pengembangan website. Kami mengutamakan komunikasi yang jelas, pekerjaan yang teliti, dan solusi yang sesuai kebutuhan Anda.');
INSERT INTO public.services(name,description,tasks,price,icon,position) VALUES
('Service Laptop','Kembalikan performa laptop Anda untuk bekerja tanpa hambatan.',ARRAY['Instalasi Windows dan aplikasi','Penggantian layar, keyboard, dan baterai','Upgrade RAM dan SSD','Cleaning dan perbaikan laptop'],0,'laptop',1),
('Service HP','Solusi perbaikan smartphone, dari perangkat hingga software.',ARRAY['Penggantian layar dan baterai','Mengatasi lupa pola pada perangkat milik Anda','Perbaikan tombol dan IC Power','Perbaikan software'],0,'phone',2),
('Excel Tingkat Lanjut','Ubah data yang rumit menjadi laporan yang rapi dan bermakna.',ARRAY['Pengolahan dan pembersihan data','VLOOKUP, XLOOKUP, IF bertingkat, SUMIFS','Otomatisasi laporan, stok, dan keuangan','PivotTable dan dashboard monitoring'],0,'excel',3),
('Joki Skripsi','Pendampingan akademik untuk membantu Anda menyelesaikan karya sendiri.',ARRAY['Pendampingan pengerjaan skripsi','Konsultasi dan pengolahan data','Penyuntingan, format, dan revisi dokumen'],0,'academic',4),
('Layanan Web','Bangun kehadiran digital yang profesional untuk bisnis Anda.',ARRAY['Pembuatan website','Landing page','Sistem berbasis web','Perbaikan bug dan error'],0,'web',5);