-- 새 프로젝트용: Supabase 대시보드 > SQL Editor 에 붙여 넣고 실행하세요.
-- 로그인이 없던 예전 테이블을 쓰고 있다면 이 파일 대신 add-login.sql 을 실행하세요.
create table public.notes (
  id uuid primary key default gen_random_uuid(),
  -- 글쓴이. 앱이 보내지 않아도 로그인한 사용자의 id가 들어가고, 계정을 지우면 노트도 지워집니다.
  user_id uuid default auth.uid() references auth.users (id) on delete cascade,
  mission text not null check (char_length(mission) between 1 and 20),
  title text not null check (char_length(title) between 1 and 80),
  content text not null check (char_length(content) between 1 and 5000),
  status text not null default 'learning' check (status in ('learning', 'done')),
  created_at timestamptz not null default now()
);

alter table public.notes enable row level security;

-- 읽기는 누구나 할 수 있습니다. 공개되는 글이니 개인정보를 적지 마세요.
create policy "anyone can read notes" on public.notes
  for select to anon, authenticated using (true);

-- 쓰기는 로그인한 사람이 자기 노트에만 할 수 있습니다.
-- using은 지금 있는 행을, with check는 저장하려는 행을 검사합니다.
create policy "users insert own notes" on public.notes
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "users update own notes" on public.notes
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "users delete own notes" on public.notes
  for delete to authenticated using ((select auth.uid()) = user_id);

revoke all on public.notes from anon, authenticated;
grant select on public.notes to anon;
grant select, insert, update, delete on public.notes to authenticated;
