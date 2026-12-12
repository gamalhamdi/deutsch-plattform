-- Deutsch Komplett — تقدّم المستخدمين (Supabase / Postgres)
-- شغّل الملف ده مرة واحدة في SQL Editor بتاع المشروع.

create table if not exists public.dk_progress (
  user_id uuid primary key references auth.users (id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.dk_progress enable row level security;

drop policy if exists "dk_progress_select_own" on public.dk_progress;
create policy "dk_progress_select_own" on public.dk_progress
  for select to authenticated using (auth.uid() = user_id);

drop policy if exists "dk_progress_insert_own" on public.dk_progress;
create policy "dk_progress_insert_own" on public.dk_progress
  for insert to authenticated with check (auth.uid() = user_id);

drop policy if exists "dk_progress_update_own" on public.dk_progress;
create policy "dk_progress_update_own" on public.dk_progress
  for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- anon (زائر مش مسجّل) مالوش أي صلاحية على الجدول
revoke all on public.dk_progress from anon;
grant select, insert, update on public.dk_progress to authenticated;

create or replace function public.dk_touch_updated_at()
returns trigger language plpgsql as $fn$
begin
  new.updated_at = now();
  return new;
end
$fn$;

drop trigger if exists dk_progress_touch on public.dk_progress;
create trigger dk_progress_touch
  before update on public.dk_progress
  for each row execute function public.dk_touch_updated_at();
