export interface Genre {
  id: number;
  name: string;
  description?: string;
}

export interface Instrument {
  id: number;
  name: string;
  type?: string;
}

export interface Album {
  id: number;
  title: string;
  releaseYear?: number;
  tracksCount?: number;
  musicianId: number;
}

export interface Event {
  id: number;
  title: string;
  eventDate: string;
  venue?: string;
  city?: string;
  musicianId: number;
}

export interface Musician {
  id: number;
  name: string;
  birthDate?: string;
  country?: string;
  biography?: string;
  photoUrl?: string;
  isActive: boolean;
  genres: Genre[];
  instruments: Instrument[];
  albums?: Album[];
  events?: Event[];
  createdAt: string;
  updatedAt: string;
}

export interface CreateMusicianDto {
  name: string;
  birthDate?: string;
  country?: string;
  biography?: string;
  photoUrl?: string;
  isActive?: boolean;
  genreIds?: number[];
  instrumentIds?: number[];
}

export interface AuthResponse {
  id: number;
  username: string;
  email: string;
  role: string;
  token: string;
}
