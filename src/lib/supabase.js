import { createClient } from '@supabase/supabase-js';

// Vite는 이름이 VITE_로 시작하는 환경변수만 브라우저 코드에 넣어 준다.
const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

// 환경변수가 없으면 앱 전체가 멈추지 않도록, 요청할 때 오류를 던져 화면에 표시한다.
export const hasSupabase = Boolean(url && key);
const client = hasSupabase ? createClient(url, key) : null;

export function getSupabase() {
  if (!client) {
    throw new Error('Supabase 환경변수가 설정되지 않았습니다.');
  }
  return client;
}
