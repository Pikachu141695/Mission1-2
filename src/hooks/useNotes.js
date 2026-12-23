import { useCallback } from 'react';
import { fetchNote, fetchNotes } from '../lib/notesApi.js';
import { useRequest } from './useRequest.js';

export function useNotes() {
  return useRequest(fetchNotes);
}

export function useNote(id) {
  const request = useCallback(() => fetchNote(id), [id]);
  return useRequest(request);
}
