-- เซฟเกม 1 แถวต่อผู้เล่น 1 คน
create table public.game_saves (
  user_id uuid primary key references auth.users (id) on delete cascade,
  data jsonb not null check (jsonb_typeof(data) = 'object' and octet_length(data::text) <= 32768),
  rev integer not null default 1 check (rev > 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ทุกการบันทึกต้องเพิ่มเลข rev ทีละ 1 กันสองเครื่องเขียนทับกัน
create function public.game_saves_touch() returns trigger
language plpgsql security invoker set search_path = '' as $$
begin
  if new.rev <> old.rev + 1 then
    raise exception 'rev must increase by one';
  end if;
  new.user_id := old.user_id;
  new.created_at := old.created_at;
  new.updated_at := now();
  return new;
end $$;
revoke execute on function public.game_saves_touch() from public;

create trigger game_saves_touch before update on public.game_saves
  for each row execute function public.game_saves_touch();

-- ผู้เล่นเห็นและแก้ได้เฉพาะเซฟของตัวเอง
alter table public.game_saves enable row level security;
revoke all on public.game_saves from anon, authenticated;
grant select, insert, update, delete on public.game_saves to authenticated;

create policy "read own save" on public.game_saves for select to authenticated using ((select auth.uid()) = user_id);
create policy "create own save" on public.game_saves for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "update own save" on public.game_saves for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "delete own save" on public.game_saves for delete to authenticated using ((select auth.uid()) = user_id);
