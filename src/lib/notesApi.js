import { getSupabase } from './supabase.js';

// Supabase는 실패해도 예외를 던지지 않고 { data, error }를 돌려준다.
// 여기서 예외로 바꿔 두면 호출하는 쪽은 try/catch 하나로 처리할 수 있다.
async function run(query) {
  const { data, error } = await query;
  if (error) throw new Error(error.message);
  return data;
}

// CRUD 함수가 모두 notes 테이블을 쓴다.
const table = () => getSupabase().from('notes');

// 최신 노트가 먼저 오도록 조회한다.
export async function fetchNotes() {
  return run(table().select('*').order('created_at', { ascending: false }));
}

// 없는 노트면 null을 돌려준다.
export async function fetchNote(id) {
  return run(table().select('*').eq('id', id).maybeSingle());
}

// 글쓴이(user_id)는 데이터베이스가 로그인한 사용자로 채운다.
// 저장된 노트(새 id 포함)를 돌려받아 상세 화면으로 이동할 때 쓴다.
export async function createNote(values) {
  return run(table().insert(values).select().single());
}

// 남의 노트를 고치거나 지우려 하면 데이터베이스 정책이 막아 오류 없이 0건이 된다.
// 성공으로 잘못 알리지 않도록 0건이면 예외로 바꾼다.
async function runOwn(query) {
  const note = await run(query.select().maybeSingle());
  if (!note) throw new Error('내가 쓴 노트만 수정하거나 삭제할 수 있습니다.');
  return note;
}

// id가 같은 노트만 수정한다.
export async function updateNote(id, values) {
  return runOwn(table().update(values).eq('id', id));
}

// id가 같은 노트만 삭제한다.
export async function deleteNote(id) {
  return runOwn(table().delete().eq('id', id));
}
