import React from 'react';
import { Link } from 'react-router-dom';
import { Musician } from '../types';

interface Props {
  musician: Musician;
  isAuth: boolean;
  onDelete?: (id: number) => void;
}

const AVATARS = ['🎸', '🎹', '🎺', '🎻', '🥁', '🎷', '🎙️', '🎵', '🎶', '🪗'];

function getAvatar(name: string) {
  const code = name.charCodeAt(0) + (name.charCodeAt(1) || 0);
  return AVATARS[code % AVATARS.length];
}

const MusicianCard: React.FC<Props> = ({ musician, isAuth, onDelete }) => {
  const avatar = getAvatar(musician.name);

  return (
    <div className="musician-card">
      <div className="card-top-accent" />

      <div className="card-header-row">
        <div className="card-avatar">{avatar}</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <h3 className="card-name">{musician.name}</h3>
          <div className="card-meta">
            {musician.country && (
              <span>🌍 {musician.country}</span>
            )}
            {musician.birthDate && (
              <span>📅 {musician.birthDate}</span>
            )}
          </div>
        </div>
      </div>

      <div className="card-tags">
        {musician.genres?.slice(0, 3).map(g => (
          <span key={g.id} className="tag-genre">{g.name}</span>
        ))}
        {musician.genres?.length > 3 && (
          <span className="tag-genre" style={{ opacity: .6 }}>+{musician.genres.length - 3}</span>
        )}
        {musician.instruments?.slice(0, 2).map(i => (
          <span key={i.id} className="tag-instrument">{i.name}</span>
        ))}
        {musician.instruments?.length > 2 && (
          <span className="tag-instrument" style={{ opacity: .6 }}>+{musician.instruments.length - 2}</span>
        )}
      </div>

      {musician.biography && (
        <div style={{ padding: '0 1.1rem .8rem', color: 'var(--muted)', fontSize: '.82rem', lineHeight: '1.5' }}>
          {musician.biography.length > 90
            ? musician.biography.slice(0, 90) + '…'
            : musician.biography}
        </div>
      )}

      <div className="card-footer-actions">
        <Link
          to={`/musician/${musician.id}`}
          className="btn-outline-custom"
          style={{ flex: 1, justifyContent: 'center', textDecoration: 'none' }}
        >
          Подробнее
        </Link>
        {isAuth && (
          <>
            <Link
              to={`/edit/${musician.id}`}
              className="btn-ghost"
              title="Редактировать"
              style={{ textDecoration: 'none' }}
            >
              ✏️
            </Link>
            <button
              className="btn-danger-ghost"
              title="Удалить"
              onClick={() => onDelete?.(musician.id)}
            >
              🗑️
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default MusicianCard;
