import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Musician } from '../types';
import {
  fetchMusicianById,
  createAlbum,
  deleteAlbum,
  createEvent,
  deleteEvent,
} from '../api/musicianApi';

interface Props {
  isAuth: boolean;
}

const AVATARS = ['🎸', '🎹', '🎺', '🎻', '🥁', '🎷', '🎙️', '🎵', '🎶', '🪗'];
function getAvatar(name: string) {
  const code = name.charCodeAt(0) + (name.charCodeAt(1) || 0);
  return AVATARS[code % AVATARS.length];
}

const MusicianDetailPage: React.FC<Props> = ({ isAuth }) => {
  const { id } = useParams<{ id: string }>();
  const [musician, setMusician] = useState<Musician | null>(null);
  const [loading, setLoading] = useState(true);

  const [albumTitle, setAlbumTitle] = useState('');
  const [albumYear, setAlbumYear] = useState('');
  const [albumTracks, setAlbumTracks] = useState('');

  const [eventTitle, setEventTitle] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [eventVenue, setEventVenue] = useState('');
  const [eventCity, setEventCity] = useState('');

  const reload = () => {
    if (!id) return;
    fetchMusicianById(Number(id))
      .then(setMusician)
      .catch(() => alert('Ошибка загрузки'))
      .finally(() => setLoading(false));
  };

  useEffect(() => { reload(); }, [id]);

  const handleAddAlbum = async () => {
    if (!albumTitle.trim()) return;
    try {
      await createAlbum({
        title: albumTitle,
        releaseYear: albumYear ? Number(albumYear) : undefined,
        tracksCount: albumTracks ? Number(albumTracks) : undefined,
        musicianId: Number(id),
      });
      setAlbumTitle(''); setAlbumYear(''); setAlbumTracks('');
      reload();
    } catch { alert('Ошибка добавления альбома'); }
  };

  const handleDeleteAlbum = async (albumId: number) => {
    if (!window.confirm('Удалить этот альбом?')) return;
    await deleteAlbum(albumId);
    reload();
  };

  const handleAddEvent = async () => {
    if (!eventTitle.trim() || !eventDate) return;
    try {
      await createEvent({
        title: eventTitle,
        eventDate,
        venue: eventVenue || undefined,
        city: eventCity || undefined,
        musicianId: Number(id),
      });
      setEventTitle(''); setEventDate(''); setEventVenue(''); setEventCity('');
      reload();
    } catch { alert('Ошибка добавления события'); }
  };

  const handleDeleteEvent = async (eventId: number) => {
    if (!window.confirm('Удалить это событие?')) return;
    await deleteEvent(eventId);
    reload();
  };

  if (loading) {
    return (
      <div className="loading-center">
        <div className="spinner-custom" />
        <span style={{ fontSize: '.9rem' }}>Загрузка...</span>
      </div>
    );
  }

  if (!musician) {
    return (
      <div className="page-container">
        <div className="empty-state">
          <div className="empty-state-icon">❓</div>
          <h4>Музыкант не найден</h4>
          <Link to="/" className="btn-outline-custom" style={{ marginTop: '1rem' }}>
            ← Вернуться к каталогу
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container" style={{ maxWidth: 900 }}>
      <Link to="/" className="back-link">← Каталог</Link>

      {/* Hero */}
      <div className="detail-hero">
        <div className="d-flex align-items-center gap-3 flex-wrap" style={{ position: 'relative', zIndex: 1 }}>
          <div className="detail-hero-avatar">{getAvatar(musician.name)}</div>
          <div style={{ flex: 1 }}>
            <h1 className="detail-hero-name">{musician.name}</h1>
            <div className="detail-hero-meta">
              {musician.country && <span>🌍 {musician.country}</span>}
              {musician.birthDate && <span>📅 {musician.birthDate}</span>}
              {musician.isActive !== false && <span>✅ Активен</span>}
            </div>
          </div>
          {isAuth && (
            <Link
              to={`/edit/${musician.id}`}
              className="btn-primary-custom"
              style={{ textDecoration: 'none', background: 'rgba(255,255,255,.15)', backdropFilter: 'blur(4px)', border: '1px solid rgba(255,255,255,.2)', boxShadow: 'none' }}
            >
              ✏️ Редактировать
            </Link>
          )}
        </div>
      </div>

      {/* Biography */}
      {musician.biography && (
        <div className="detail-section">
          <div className="detail-section-title">Биография</div>
          <p className="biography-text">{musician.biography}</p>
        </div>
      )}

      {/* Tags */}
      <div className="row g-3" style={{ marginBottom: '1.25rem' }}>
        <div className="col-md-6">
          <div className="detail-section" style={{ marginBottom: 0, height: '100%' }}>
            <div className="detail-section-title">Жанры</div>
            {musician.genres?.length ? (
              <div className="filter-pills">
                {musician.genres.map(g => (
                  <span key={g.id} className="tag-genre" style={{ fontSize: '.82rem', padding: '.3rem .8rem' }}>
                    {g.name}
                  </span>
                ))}
              </div>
            ) : <span style={{ color: 'var(--muted)', fontSize: '.88rem' }}>Не указаны</span>}
          </div>
        </div>
        <div className="col-md-6">
          <div className="detail-section" style={{ marginBottom: 0, height: '100%' }}>
            <div className="detail-section-title">Инструменты</div>
            {musician.instruments?.length ? (
              <div className="filter-pills">
                {musician.instruments.map(i => (
                  <span key={i.id} className="tag-instrument" style={{ fontSize: '.82rem', padding: '.3rem .8rem' }}>
                    {i.name}
                  </span>
                ))}
              </div>
            ) : <span style={{ color: 'var(--muted)', fontSize: '.88rem' }}>Не указаны</span>}
          </div>
        </div>
      </div>

      {/* Albums */}
      <div className="detail-section">
        <div className="detail-section-title">
          🎵 Дискография
          {musician.albums?.length ? (
            <span className="count-badge" style={{ marginLeft: '.5rem' }}>{musician.albums.length}</span>
          ) : null}
        </div>

        {musician.albums?.length ? (
          musician.albums.map(a => (
            <div key={a.id} className="record-item">
              <div className="record-item-info">
                <strong>{a.title}</strong>
                {a.releaseYear && <span>({a.releaseYear})</span>}
                {a.tracksCount && <span>— {a.tracksCount} треков</span>}
              </div>
              {isAuth && (
                <button className="btn-danger-ghost" onClick={() => handleDeleteAlbum(a.id)} style={{ padding: '.3rem .5rem', fontSize: '.8rem' }}>
                  ✕
                </button>
              )}
            </div>
          ))
        ) : (
          <p style={{ color: 'var(--muted)', fontSize: '.88rem', margin: 0 }}>Альбомы не добавлены</p>
        )}

        {isAuth && (
          <div className="add-record-form">
            <div className="add-record-title">+ Добавить альбом</div>
            <div className="row g-2 align-items-end">
              <div className="col-md-4">
                <input className="form-control-custom" style={{ fontSize: '.85rem', padding: '.5rem .7rem' }} placeholder="Название" value={albumTitle} onChange={e => setAlbumTitle(e.target.value)} />
              </div>
              <div className="col-md-3">
                <input type="number" className="form-control-custom" style={{ fontSize: '.85rem', padding: '.5rem .7rem' }} placeholder="Год выпуска" value={albumYear} onChange={e => setAlbumYear(e.target.value)} />
              </div>
              <div className="col-md-3">
                <input type="number" className="form-control-custom" style={{ fontSize: '.85rem', padding: '.5rem .7rem' }} placeholder="Треков" value={albumTracks} onChange={e => setAlbumTracks(e.target.value)} />
              </div>
              <div className="col-md-2">
                <button className="btn-primary-custom" style={{ width: '100%', justifyContent: 'center', padding: '.5rem' }} onClick={handleAddAlbum}>+</button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Events */}
      <div className="detail-section">
        <div className="detail-section-title">
          📅 Концерты и события
          {musician.events?.length ? (
            <span className="count-badge" style={{ marginLeft: '.5rem' }}>{musician.events.length}</span>
          ) : null}
        </div>

        {musician.events?.length ? (
          musician.events.map(ev => (
            <div key={ev.id} className="record-item">
              <div className="record-item-info">
                <strong>{ev.title}</strong>
                <span>{ev.eventDate}</span>
                {ev.venue && <span>— {ev.venue}</span>}
                {ev.city && <span>({ev.city})</span>}
              </div>
              {isAuth && (
                <button className="btn-danger-ghost" onClick={() => handleDeleteEvent(ev.id)} style={{ padding: '.3rem .5rem', fontSize: '.8rem' }}>
                  ✕
                </button>
              )}
            </div>
          ))
        ) : (
          <p style={{ color: 'var(--muted)', fontSize: '.88rem', margin: 0 }}>События не добавлены</p>
        )}

        {isAuth && (
          <div className="add-record-form">
            <div className="add-record-title">+ Добавить событие</div>
            <div className="row g-2 align-items-end">
              <div className="col-md-3">
                <input className="form-control-custom" style={{ fontSize: '.85rem', padding: '.5rem .7rem' }} placeholder="Название" value={eventTitle} onChange={e => setEventTitle(e.target.value)} />
              </div>
              <div className="col-md-3">
                <input type="date" className="form-control-custom" style={{ fontSize: '.85rem', padding: '.5rem .7rem' }} value={eventDate} onChange={e => setEventDate(e.target.value)} />
              </div>
              <div className="col-md-2">
                <input className="form-control-custom" style={{ fontSize: '.85rem', padding: '.5rem .7rem' }} placeholder="Площадка" value={eventVenue} onChange={e => setEventVenue(e.target.value)} />
              </div>
              <div className="col-md-2">
                <input className="form-control-custom" style={{ fontSize: '.85rem', padding: '.5rem .7rem' }} placeholder="Город" value={eventCity} onChange={e => setEventCity(e.target.value)} />
              </div>
              <div className="col-md-2">
                <button className="btn-primary-custom" style={{ width: '100%', justifyContent: 'center', padding: '.5rem' }} onClick={handleAddEvent}>+</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MusicianDetailPage;
