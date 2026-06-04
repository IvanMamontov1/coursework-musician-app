import React, { useState, useEffect, useCallback } from 'react';
import { Musician } from '../types';
import { fetchMusicians, deleteMusician, searchMusicians } from '../api/musicianApi';
import MusicianCard from '../components/MusicianCard';
import SearchBar from '../components/SearchBar';
import GenreFilter from '../components/GenreFilter';

interface Props {
  isAuth: boolean;
}

const HomePage: React.FC<Props> = ({ isAuth }) => {
  const [musicians, setMusicians] = useState<Musician[]>([]);
  const [allMusicians, setAllMusicians] = useState<Musician[]>([]);
  const [search, setSearch] = useState('');
  const [genreId, setGenreId] = useState<number | null>(null);
  const [country, setCountry] = useState('');
  const [loading, setLoading] = useState(true);

  const countries = Array.from(
    new Set(allMusicians.map(m => m.country).filter(Boolean) as string[])
  ).sort();

  const loadMusicians = useCallback(async () => {
    setLoading(true);
    try {
      if (search.trim()) {
        const data = await searchMusicians(search);
        setMusicians(data);
      } else {
        const params: Record<string, string> = {};
        if (genreId) params.genreId = String(genreId);
        if (country) params.country = country;
        const data = await fetchMusicians(params);
        setMusicians(data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [genreId, country, search]);

  // Load all musicians once for stats and country list
  useEffect(() => {
    fetchMusicians().then(setAllMusicians).catch(console.error);
  }, []);

  useEffect(() => {
    const timer = setTimeout(loadMusicians, 300);
    return () => clearTimeout(timer);
  }, [loadMusicians]);

  const handleDelete = async (id: number) => {
    if (!window.confirm('Удалить этого музыканта?')) return;
    try {
      await deleteMusician(id);
      setMusicians(prev => prev.filter(m => m.id !== id));
      setAllMusicians(prev => prev.filter(m => m.id !== id));
    } catch {
      alert('Ошибка удаления');
    }
  };

  const handleReset = () => {
    setSearch('');
    setGenreId(null);
    setCountry('');
  };

  const hasFilters = !!search || genreId !== null || !!country;

  const genreCount = new Set(
    allMusicians.flatMap(m => m.genres?.map(g => g.id) || [])
  ).size;

  const instrCount = new Set(
    allMusicians.flatMap(m => m.instruments?.map(i => i.id) || [])
  ).size;

  return (
    <div className="page-container">
      {/* Hero */}
      <div className="hero-banner">
        <div className="hero-text" style={{ position: 'relative', zIndex: 1 }}>
          <h1>Каталог музыкантов</h1>
          <p>
            База данных исполнителей со всего мира — изучайте биографии,
            дискографии и концертные события.
          </p>
        </div>
        <div className="hero-stats">
          <div className="hero-stat">
            <div className="hero-stat-num">{allMusicians.length}</div>
            <div className="hero-stat-label">Музыкантов</div>
          </div>
          <div className="hero-stat">
            <div className="hero-stat-num">{genreCount}</div>
            <div className="hero-stat-label">Жанров</div>
          </div>
          <div className="hero-stat">
            <div className="hero-stat-num">{instrCount}</div>
            <div className="hero-stat-label">Инструментов</div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="filter-panel">
        <div className="row g-3 align-items-start">
          <div className="col-md-4">
            <div className="filter-section-label">Поиск</div>
            <SearchBar
              value={search}
              onChange={v => { setSearch(v); setGenreId(null); setCountry(''); }}
            />
          </div>
          <div className="col-md-8">
            <div className="filter-section-label">Жанр</div>
            <GenreFilter value={genreId} onChange={v => { setGenreId(v); setSearch(''); }} />
          </div>
        </div>

        {countries.length > 0 && !search && (
          <div style={{ marginTop: '1rem' }}>
            <div className="filter-section-label">Страна</div>
            <div className="filter-pills">
              <button
                className={`pill${country === '' ? ' active' : ''}`}
                onClick={() => setCountry('')}
              >
                Все страны
              </button>
              {countries.map(c => (
                <button
                  key={c}
                  className={`pill${country === c ? ' active' : ''}`}
                  onClick={() => setCountry(c)}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        )}

        {hasFilters && (
          <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '.85rem', color: 'var(--muted)' }}>
              Найдено: <strong style={{ color: 'var(--text)' }}>{musicians.length}</strong>
            </span>
            <button className="btn-ghost" onClick={handleReset} style={{ fontSize: '.82rem', padding: '.3rem .7rem' }}>
              ✕ Сбросить фильтры
            </button>
          </div>
        )}
      </div>

      {/* Results */}
      {loading ? (
        <div className="loading-center">
          <div className="spinner-custom" />
          <span style={{ fontSize: '.9rem' }}>Загрузка...</span>
        </div>
      ) : musicians.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">🎵</div>
          <h4>Музыканты не найдены</h4>
          <p>Попробуйте изменить параметры поиска или фильтра</p>
          {hasFilters && (
            <button className="btn-outline-custom" style={{ marginTop: '1.25rem' }} onClick={handleReset}>
              Сбросить фильтры
            </button>
          )}
        </div>
      ) : (
        <div className="row g-4">
          {musicians.map(m => (
            <div className="col-xl-3 col-lg-4 col-md-6" key={m.id}>
              <MusicianCard musician={m} isAuth={isAuth} onDelete={handleDelete} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default HomePage;
