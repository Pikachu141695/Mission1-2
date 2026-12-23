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

// 저장된 노트(새 id 포함)를 돌려받아 상세 화면으로 이동할 때 쓴다.
export async function createNote(values) {
  return run(table().insert(values).select().single());
}

// id가 같은 노트만 수정한다.
export async function updateNote(id, values) {
  return run(table().update(values).eq('id', id).select().single());
}

// id가 같은 노트만 삭제한다.
export async function deleteNote(id) {
  return run(table().delete().eq('id', id).select().single());
}
