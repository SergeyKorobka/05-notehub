import axios from 'axios';
import type { Note, NoteTag } from '../types/note';

const notesApi = axios.create({
  baseURL: 'https://notehub-public.goit.study/api',
  headers: {
    Authorization: `Bearer ${import.meta.env.VITE_NOTEHUB_TOKEN}`,
  },
});

interface FetchNotesResponse {
  notes: Note[];
  totalPages: number;
}

export async function fetchNotes(search: string = '', page: number = 1) {
  const { data } = await notesApi.get<FetchNotesResponse>('/notes', {
    params: {
      search,
      page,
      perPage: 12,
    },
  });

  return data;
}

interface NotePayload {
  title: string;
  content?: string;
  tag: NoteTag;
}

export async function createNote(payload: NotePayload) {
  const { data } = await notesApi.post<Note>('/notes', payload);
  return data;
}

export async function deleteNote(noteId: Note['id']) {
  const { data } = await notesApi.delete<Note>(`/notes/${noteId}`);
  return data;
}
