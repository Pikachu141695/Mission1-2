import { useCallback } from 'react';
import { fetchNote, fetchNotes } from '../lib/notesApi.js';
import { useRequest } from './useRequest.js';

// 페이지가 조회 과정(요청, 로딩, 에러, 취소)을 몰라도 되도록 훅으로 분리했다.

// 노트 전체를 조회한다. 홈과 목록 페이지가 함께 쓴다.
export function useNotes() {
  return useRequest(fetchNotes);
}

// 노트 하나를 조회한다. 상세와 수정 페이지가 함께 쓴다.
// useCallback이 없으면 렌더링마다 새 함수가 되어 useRequest의 useEffect가 끝없이 다시 실행된다.
export function useNote(id) {
  const request = useCallback(() => fetchNote(id), [id]);
  return useRequest(request);
}
