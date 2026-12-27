-- 로그인이 없던 notes 테이블에 글쓴이와 새 접근 규칙을 붙입니다. 있던 노트는 지우지 않습니다.
-- 1단계는 로그인 기능을 배포하기 전에, 2단계는 배포한 뒤에 실행합니다.
-- 이 순서면 예전 앱과 새 앱이 바뀌는 동안에도 사이트가 멈추지 않습니다.

-- ===== 1단계: 배포 전 =====
begin;
-- 칸을 먼저 만들고 기본값은 나중에 붙여, 이미 있는 노트의 글쓴이는 비워 둡니다.
alter table public.notes add column user_id uuid references auth.users (id) on delete cascade;
alter table public.notes alter column user_id set default auth.uid();

create policy "anyone can read notes" on public.notes
  for select to anon, authenticated using (true);
create policy "users insert own notes" on public.notes
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "users update own notes" on public.notes
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "users delete own notes" on public.notes
  for delete to authenticated using ((select auth.uid()) = user_id);
revoke all on public.notes from authenticated;
grant select, insert, update, delete on public.notes to authenticated;
commit;

-- ===== 2단계: 배포 후 =====
-- 로그인하지 않은 방문자의 쓰기 권한을 없앱니다.
begin;
drop policy "anyone can use notes" on public.notes;
revoke all on public.notes from anon;
grant select on public.notes to anon;
commit;
