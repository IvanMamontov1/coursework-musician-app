import React, { useState, useEffect, FormEvent } from 'react';
import { Genre, Instrument, CreateMusicianDto } from '../types';
import { fetchGenres, fetchInstruments } from '../api/musicianApi';

interface Props {
  initial?: Partial<CreateMusicianDto> & { genres?: Genre[]; instruments?: Instrument[] };
  onSubmit: (data: CreateMusicianDto) => void;
  submitLabel?: string;
}

const MusicianForm: React.FC<Props> = ({ initial, onSubmit, submitLabel = 'Сохранить' }) => {
  const [name, setName] = useState(initial?.name || '');
  const [birthDate, setBirthDate] = useState(initial?.birthDate || '');
  const [country, setCountry] = useState(initial?.country || '');
  const [biography, setBiography] = useState(initial?.biography || '');
  const [photoUrl, setPhotoUrl] = useState(initial?.photoUrl || '');
  const [selectedGenres, setSelectedGenres] = useState<number[]>(
    initial?.genreIds || initial?.genres?.map(g => g.id) || []
  );
  const [selectedInstruments, setSelectedInstruments] = useState<number[]>(
    initial?.instrumentIds || initial?.instruments?.map(i => i.id) || []
  );

  const [genres, setGenres] = useState<Genre[]>([]);
  const [instruments, setInstruments] = useState<Instrument[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    fetchGenres().then(setGenres).catch(console.error);
    fetchInstruments().then(setInstruments).catch(console.error);
  }, []);

  useEffect(() => {
    if (initial) {
      setName(initial.name || '');
      setBirthDate(initial.birthDate || '');
      setCountry(initial.country || '');
      setBiography(initial.biography || '');
      setPhotoUrl(initial.photoUrl || '');
      setSelectedGenres(initial.genreIds || initial.genres?.map(g => g.id) || []);
      setSelectedInstruments(initial.instrumentIds || initial.instruments?.map(i => i.id) || []);
    }
  }, [initial]);

  const toggleGenre = (id: number) =>
    setSelectedGenres(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);

  const toggleInstrument = (id: number) =>
    setSelectedInstruments(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);

  const validate = (): boolean => {
    const errs: Record<string, string> = {};
    if (!name.trim()) errs.name = 'Имя обязательно для заполнения';
    if (name.length > 200) errs.name = 'Максимум 200 символов';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({
      name: name.trim(),
      birthDate: birthDate || undefined,
      country: country || undefined,
      biography: biography || undefined,
      photoUrl: photoUrl || undefined,
      genreIds: selectedGenres,
      instrumentIds: selectedInstruments,
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* Основная информация */}
      <div className="form-section-title">Основная информация</div>

      <div style={{ marginBottom: '1rem' }}>
        <label className="form-label-custom">Имя / Псевдоним *</label>
        <input
          className={`form-control-custom${errors.name ? ' is-invalid' : ''}`}
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="Например: Фредерик Шопен"
        />
        {errors.name && <div className="form-error">{errors.name}</div>}
      </div>

      <div className="row g-3" style={{ marginBottom: '1rem' }}>
        <div className="col-md-6">
          <label className="form-label-custom">Дата рождения</label>
          <input
            type="date"
            className="form-control-custom"
            value={birthDate}
            onChange={e => setBirthDate(e.target.value)}
          />
        </div>
        <div className="col-md-6">
          <label className="form-label-custom">Страна</label>
          <input
            className="form-control-custom"
            value={country}
            onChange={e => setCountry(e.target.value)}
            placeholder="Например: Россия"
          />
        </div>
      </div>

      <div style={{ marginBottom: '1rem' }}>
        <label className="form-label-custom">Биография</label>
        <textarea
          className="form-control-custom"
          rows={4}
          value={biography}
          onChange={e => setBiography(e.target.value)}
          placeholder="Краткая биография музыканта..."
          style={{ resize: 'vertical' }}
        />
      </div>

      <div style={{ marginBottom: '1rem' }}>
        <label className="form-label-custom">URL фотографии</label>
        <input
          className="form-control-custom"
          value={photoUrl}
          onChange={e => setPhotoUrl(e.target.value)}
          placeholder="https://example.com/photo.jpg"
        />
      </div>

      {/* Жанры */}
      <div className="form-section-title">Жанры</div>
      <div className="filter-pills" style={{ marginBottom: '1.25rem' }}>
        {genres.map(g => (
          <button
            key={g.id}
            type="button"
            className={`pill${selectedGenres.includes(g.id) ? ' active' : ''}`}
            onClick={() => toggleGenre(g.id)}
          >
            {g.name}
          </button>
        ))}
      </div>

      {/* Инструменты */}
      <div className="form-section-title">Инструменты</div>
      <div className="filter-pills" style={{ marginBottom: '1.5rem' }}>
        {instruments.map(i => (
          <button
            key={i.id}
            type="button"
            className={`pill${selectedInstruments.includes(i.id) ? ' active' : ''}`}
            style={
              selectedInstruments.includes(i.id)
                ? { background: 'var(--teal)', borderColor: 'var(--teal)', color: '#fff', boxShadow: '0 2px 8px rgba(13,148,136,.3)' }
                : {}
            }
            onClick={() => toggleInstrument(i.id)}
          >
            {i.name}
          </button>
        ))}
      </div>

      <button type="submit" className="btn-primary-custom" style={{ padding: '.7rem 2rem' }}>
        {submitLabel}
      </button>
    </form>
  );
};

export default MusicianForm;
