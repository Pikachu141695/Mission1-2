import { getSupabase } from './supabase.js';

// Supabase는 실패해도 예외를 던지지 않고 { data, error }를 돌려준다.
// 여기서 예외로 바꿔 두면 호출하는 쪽은 try/catch 하나로 처리할 수 있다.
async function run(query) {
  const { data, error } = await query;
  if (error) throw new Error(error.message);
  return data;
}

const table = () => getSupabase().from('notes');

export async function fetchNotes() {
  return run(table().select('*').order('created_at', { ascending: false }));
}

// 없는 노트면 null을 돌려준다.
export async function fetchNote(id) {
  return run(table().select('*').eq('id', id).maybeSingle());
}

export async function createNote(values) {
  return run(table().insert(values).select().single());
}

export async function updateNote(id, values) {
  return run(table().update(values).eq('id', id).select().single());
}

export async function deleteNote(id) {
  return run(table().delete().eq('id', id).select().single());
}
