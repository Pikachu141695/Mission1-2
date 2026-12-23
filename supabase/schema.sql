-- Supabase 대시보드 > SQL Editor 에 붙여 넣고 실행하세요.
create table public.notes (
  id uuid primary key default gen_random_uuid(),
  mission text not null check (char_length(mission) between 1 and 20),
  title text not null check (char_length(title) between 1 and 80),
  content text not null check (char_length(content) between 1 and 5000),
  status text not null default 'learning' check (status in ('learning', 'done')),
  created_at timestamptz not null default now()
);

-- 이 미션은 로그인을 요구하지 않으므로 누구나 읽고 쓸 수 있게 엽니다.
-- 배포 주소를 아는 사람은 모두 수정·삭제할 수 있으니 개인정보를 적지 마세요.
alter table public.notes enable row level security;
create policy "anyone can use notes" on public.notes
  for all to anon using (true) with check (true);
grant select, insert, update, delete on public.notes to anon;
