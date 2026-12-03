-- Grant two free units to future accounts without changing existing balances.
alter table public.profiles
  alter column credits set default 2;

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_referrer uuid;
begin
  select id into v_referrer
    from public.profiles
   where referral_code = upper(nullif(trim(new.raw_user_meta_data ->> 'referral_code'), ''));

  insert into public.profiles (id, credits, referral_code, referred_by, email)
  values (new.id, 2, public.generate_referral_code(), v_referrer, new.email)
  on conflict (id) do nothing;
  return new;
end;
$$;
