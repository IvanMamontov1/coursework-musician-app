import { Musician, CreateMusicianDto, Genre, Instrument, Album, Event, AuthResponse } from '../types';

const BASE_URL = 'http://localhost:3002/api/v1';

function getToken(): string | null {
  return localStorage.getItem('token');
}

function authHeaders(): Record<string, string> {
  const token = getToken();
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (token) headers['Authorization'] = `Bearer ${token}`;
  return headers;
}

// --- Auth ---

export async function login(username: string, password: string): Promise<AuthResponse> {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || 'Ошибка входа');
  }
  return res.json();
}

export async function register(username: string, email: string, password: string): Promise<AuthResponse> {
  const res = await fetch(`${BASE_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, email, password }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || 'Ошибка регистрации');
  }
  return res.json();
}

// --- Musicians ---

export async function fetchMusicians(params?: Record<string, string>): Promise<Musician[]> {
  const query = params ? '?' + new URLSearchParams(params).toString() : '';
  const res = await fetch(`${BASE_URL}/musicians${query}`);
  if (!res.ok) throw new Error('Ошибка загрузки музыкантов');
  return res.json();
}

export async function fetchMusicianById(id: number): Promise<Musician> {
  const res = await fetch(`${BASE_URL}/musicians/${id}`);
  if (!res.ok) throw new Error('Музыкант не найден');
  return res.json();
}

export async function searchMusicians(q: string): Promise<Musician[]> {
  const res = await fetch(`${BASE_URL}/musicians/search?q=${encodeURIComponent(q)}`);
  if (!res.ok) throw new Error('Ошибка поиска');
  return res.json();
}

export async function createMusician(data: CreateMusicianDto): Promise<Musician> {
  const res = await fetch(`${BASE_URL}/musicians`, {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Ошибка создания музыканта');
  return res.json();
}

export async function updateMusician(id: number, data: Partial<CreateMusicianDto>): Promise<Musician> {
  const res = await fetch(`${BASE_URL}/musicians/${id}`, {
    method: 'PUT',
    headers: authHeaders(),
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Ошибка обновления музыканта');
  return res.json();
}

export async function deleteMusician(id: number): Promise<void> {
  const res = await fetch(`${BASE_URL}/musicians/${id}`, {
    method: 'DELETE',
    headers: authHeaders(),
  });
  if (!res.ok) throw new Error('Ошибка удаления музыканта');
}

// --- Genres ---

export async function fetchGenres(): Promise<Genre[]> {
  const res = await fetch(`${BASE_URL}/genres`);
  if (!res.ok) throw new Error('Ошибка загрузки жанров');
  return res.json();
}

export async function createGenre(name: string, description?: string): Promise<Genre> {
  const res = await fetch(`${BASE_URL}/genres`, {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify({ name, description }),
  });
  if (!res.ok) throw new Error('Ошибка создания жанра');
  return res.json();
}

export async function deleteGenre(id: number): Promise<void> {
  const res = await fetch(`${BASE_URL}/genres/${id}`, {
    method: 'DELETE',
    headers: authHeaders(),
  });
  if (!res.ok) throw new Error('Ошибка удаления жанра');
}

// --- Instruments ---

export async function fetchInstruments(): Promise<Instrument[]> {
  const res = await fetch(`${BASE_URL}/instruments`);
  if (!res.ok) throw new Error('Ошибка загрузки инструментов');
  return res.json();
}

export async function createInstrument(name: string, type?: string): Promise<Instrument> {
  const res = await fetch(`${BASE_URL}/instruments`, {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify({ name, type }),
  });
  if (!res.ok) throw new Error('Ошибка создания инструмента');
  return res.json();
}

// --- Albums ---

export async function fetchAlbums(musicianId?: number): Promise<Album[]> {
  const query = musicianId ? `?musicianId=${musicianId}` : '';
  const res = await fetch(`${BASE_URL}/albums${query}`);
  if (!res.ok) throw new Error('Ошибка загрузки альбомов');
  return res.json();
}

export async function createAlbum(data: { title: string; releaseYear?: number; tracksCount?: number; musicianId: number }): Promise<Album> {
  const res = await fetch(`${BASE_URL}/albums`, {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Ошибка создания альбома');
  return res.json();
}

export async function deleteAlbum(id: number): Promise<void> {
  const res = await fetch(`${BASE_URL}/albums/${id}`, {
    method: 'DELETE',
    headers: authHeaders(),
  });
  if (!res.ok) throw new Error('Ошибка удаления альбома');
}

// --- Events ---

export async function fetchEvents(musicianId?: number): Promise<Event[]> {
  const query = musicianId ? `?musicianId=${musicianId}` : '';
  const res = await fetch(`${BASE_URL}/events${query}`);
  if (!res.ok) throw new Error('Ошибка загрузки событий');
  return res.json();
}

export async function createEvent(data: { title: string; eventDate: string; venue?: string; city?: string; musicianId: number }): Promise<Event> {
  const res = await fetch(`${BASE_URL}/events`, {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Ошибка создания события');
  return res.json();
}

export async function deleteEvent(id: number): Promise<void> {
  const res = await fetch(`${BASE_URL}/events/${id}`, {
    method: 'DELETE',
    headers: authHeaders(),
  });
  if (!res.ok) throw new Error('Ошибка удаления события');
}
