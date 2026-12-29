-- จำกัดการสมัคร: ไม่เกิน 30 ครั้งต่อชั่วโมงต่อเครือข่าย เรียกได้เฉพาะ Edge Function signup
create table public.signup_attempts (
  key text not null,
  at timestamptz not null default now()
);
create index signup_attempts_key_at on public.signup_attempts (key, at);
alter table public.signup_attempts enable row level security;
revoke all on public.signup_attempts from anon, authenticated;

create function public.signup_allowed(p_key text) returns boolean
language plpgsql security invoker set search_path = '' as $$
begin
  perform pg_advisory_xact_lock(hashtext(p_key));
  delete from public.signup_attempts where at < now() - interval '1 hour';
  if (select count(*) from public.signup_attempts where key = p_key) >= 30 then
    return false;
  end if;
  insert into public.signup_attempts (key) values (p_key);
  return true;
end $$;
revoke execute on function public.signup_allowed(text) from public, anon, authenticated;
grant execute on function public.signup_allowed(text) to service_role;
grant select, insert, delete on public.signup_attempts to service_role;
