REVOKE ALL ON FUNCTION public.assign_bach_owner() FROM PUBLIC,anon,authenticated;
REVOKE EXECUTE ON FUNCTION public.has_role(uuid,public.app_role) FROM anon;